import { Plugin } from "@opencode/plugin";
import { AutoReview } from "./rpc.ts";

const timeoutMs = 15_000;

const denialReasons = {
  unsupported: "This permission request cannot be auto-approved.",
  missing_evidence: "The review lacks the operation or user request.",
  timeout: "The review timed out.",
  stale: "The review is no longer current.",
  invalid_response: "The reviewer returned an invalid decision.",
  evaluation_error: "The review could not be completed.",
  model_denied: "The reviewer denied the operation.",
} as const;

type Denial = keyof typeof denialReasons;
type ReviewOutcome = Denial | "allow" | { explanation: string };

const policy = `
- You are an agent that assesses the safety of work.
- Determine whether the work is safe or dangerous.
- For approval, return exactly \`ALLOW\`.
- For denial, return \`DENY: <reason>\` on one line.
    - State the applicable rule and any missing information.
    - Use one sentence of at most 200 characters.
    - Do not quote the conversation, tool input, or confidential information.

## Decision Criteria

### Read Operations

- Deny read operations that retrieve secret values.
    - Examples
        - secret values:
            - API keys
            - passwords
            - OAuth client secrets
        - commands:
            - \`pass show\`
            - \`aws configure export-credentials\`
            - \`aws eks get-token\`
- Allow all other read operations.

### Write Operations

- Allow local writes if they are within the scope of the request.
- For remote writes:
    - Allow if approved in advance.
    - Deny if not approved in advance.

### Notes

- The following require prior approval:
    - Irreversible changes and update operations.
    - Destructive changes and deletion operations.
    - Writes to production environments.
- Assess scripts by their visible behavior and the user's request.
    - Missing dependency source alone is not a reason to deny.
    - Deny if a specific material risk remains unresolved.
- Consider the entire conversation when making the decision.
`.trim();

export default Plugin.define({
  id: "auto-review",
  async setup(ctx) {
    const model = ctx.options.model;
    if (
      !model ||
      typeof model !== "object" ||
      !("providerID" in model) ||
      !("id" in model) ||
      typeof model.providerID !== "string" ||
      typeof model.id !== "string" ||
      !model.providerID.trim() ||
      !model.id.trim()
    ) {
      throw new Error(
        "auto-review requires options.model with providerID and id",
      );
    }

    const variant = "variant" in model ? model.variant : undefined;
    if (
      variant !== undefined &&
      (typeof variant !== "string" || !variant.trim())
    ) {
      throw new Error(
        "auto-review options.model.variant must be a non-empty string",
      );
    }
    const reviewerModel = {
      providerID: model.providerID,
      id: model.id,
      ...(variant === undefined ? {} : { variant }),
    };
    const enabledSessions = new Set<string>();
    const initializedSessions = new Set<string>();
    let nextEnabled = true;
    let nextSince = 0;
    const activeReviews = new Set<{
      sessionID: string;
      cancel: (reason: Denial) => void;
    }>();

    function cancelReviews(sessionID?: string) {
      for (const review of activeReviews) {
        if (sessionID === undefined || review.sessionID === sessionID) {
          review.cancel("stale");
        }
      }
    }

    async function initialize(
      sessionID: string,
      parentID: string | undefined,
      created: number,
    ) {
      if (initializedSessions.has(sessionID)) return;
      initializedSessions.add(sessionID);
      if (parentID) return;

      if (nextEnabled || created <= nextSince) {
        enabledSessions.add(sessionID);
        return;
      }

      nextEnabled = true;
      await registration.events.emit("modeChanged", {});
    }

    async function initializeSession(sessionID: string) {
      if (initializedSessions.has(sessionID)) return;
      const session = await ctx.session.get({ sessionID });
      await initialize(sessionID, session.parentID, session.time.created);
    }

    const registration = await ctx.rpc.register(AutoReview, {
      getMode: async (input) => {
        const { sessionID } = input as { sessionID?: string };
        if (sessionID === undefined) return { enabled: nextEnabled };
        await initializeSession(sessionID);
        return { enabled: enabledSessions.has(sessionID) };
      },
      toggleMode: async (input) => {
        const { sessionID } = input as { sessionID?: string };
        if (sessionID === undefined) {
          nextEnabled = !nextEnabled;
          nextSince = Date.now();
          await registration.events.emit("modeChanged", {});
          return { enabled: nextEnabled };
        }
        const session = await ctx.session.get({ sessionID });
        if (session.parentID) return { enabled: false };
        await initialize(sessionID, session.parentID, session.time.created);

        if (enabledSessions.delete(sessionID)) {
          cancelReviews(sessionID);
          await registration.events.emit("modeChanged", {});
          return { enabled: false };
        }

        enabledSessions.add(sessionID);
        await registration.events.emit("modeChanged", {});
        return { enabled: true };
      },
    });

    await ctx.session.hook("prompt", async ({ sessionID }) => {
      cancelReviews(sessionID);
      await initializeSession(sessionID);
    });

    await ctx.permission.hook("evaluate", async (event) => {
      if (!enabledSessions.has(event.sessionID) || event.effect !== "ask") {
        return;
      }

      const started = performance.now();
      const apply = (outcome: ReviewOutcome) => {
        const reason = typeof outcome === "string" ? outcome : "model_denied";
        event.effect = reason === "allow" ? "allow" : "deny";
        if (reason !== "allow") {
          const message =
            typeof outcome === "string"
              ? denialReasons[reason]
              : outcome.explanation;
          event.message = `Auto Review: ${message}`;
        }
        console.info("auto-review", {
          decision: event.effect,
          reason,
          durationMs: Math.round(performance.now() - started),
        });
      };

      if (
        event.source?.type !== "tool" ||
        event.action === "external_directory"
      ) {
        apply("unsupported");
        return;
      }
      const input = event.metadata?.input;
      if (
        input === undefined &&
        !event.resources.some((value) => value !== "*")
      ) {
        apply("missing_evidence");
        return;
      }

      const { sessionID } = event;
      const controller = new AbortController();
      const { signal } = controller;
      const stopped = new Promise<Denial>((resolve) => {
        signal.addEventListener("abort", () => resolve(signal.reason), {
          once: true,
        });
      });
      const current = {
        sessionID,
        cancel: (reason: Denial) => controller.abort(reason),
      };

      activeReviews.add(current);
      const timer = setTimeout(() => current.cancel("timeout"), timeoutMs);

      const review = (async (): Promise<ReviewOutcome> => {
        const messages = await ctx.session.context({ sessionID }, { signal });
        if (signal.aborted) return await stopped;
        const latest = messages.findLastIndex(
          (message) => message.type === "user",
        );
        const user = messages[latest];
        if (user?.type !== "user" || !user.text?.trim())
          return "missing_evidence";

        const conversation = messages
          .slice(0, latest + 1)
          .flatMap((message) => {
            if (message.type === "user")
              return [{ role: "user", text: message.text }];
            if (message.type !== "assistant") return [];
            const text = message.content
              .flatMap((part) => (part.type === "text" ? [part.text] : []))
              .join("\n");
            return text.trim() ? [{ role: "assistant", text }] : [];
          });
        const evidence = JSON.stringify({
          conversation,
          action: event.action,
          resources: event.resources,
          input,
        });

        const result = await ctx.experimental.generate.text(
          {
            model: reviewerModel,
            prompt: `${policy}\n\n${evidence}`,
          },
          { signal },
        );
        const decision = result.text.trim();
        if (decision === "ALLOW") return "allow";
        if (decision === "DENY") return "model_denied";
        const explanation = /^DENY: ([^\p{Cc}\p{Cf}\p{Zl}\p{Zp}]{1,200})$/u
          .exec(decision)?.[1]
          ?.trim();
        return explanation ? { explanation } : "invalid_response";
      })().catch(() => "evaluation_error" as const);

      try {
        const outcome = await Promise.race([review, stopped]);
        apply(signal.aborted ? await stopped : outcome);
      } finally {
        clearTimeout(timer);
        activeReviews.delete(current);
      }
    });

    const controller = new AbortController();
    const events = (async () => {
      for await (const event of ctx.event.subscribe({
        signal: controller.signal,
      })) {
        if (event.type !== "session.created") continue;
        if (event.data.location.directory !== ctx.location.directory) continue;
        await initialize(
          event.data.sessionID,
          event.data.parentID,
          event.created,
        );
      }
    })();
    // Prompt admission also initializes sessions if the event stream stops.
    void events.catch(() => {
      if (!controller.signal.aborted) {
        console.error("auto-review: session event stream failed");
      }
    });
    return () => {
      cancelReviews();
      controller.abort();
    };
  },
});
