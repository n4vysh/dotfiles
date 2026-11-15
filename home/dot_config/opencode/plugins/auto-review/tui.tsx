import { Plugin } from "@opencode/plugin/tui";
import { createResource, onCleanup, Show } from "solid-js";
import { AutoReview } from "./rpc.ts";

export default Plugin.define({
  id: "auto-review-tui",
  setup(ctx) {
    const api = ctx.client.rpc(AutoReview);
    let switching = false;

    function location(sessionID?: string) {
      return (
        (sessionID ? ctx.data.session.get(sessionID)?.location : undefined) ??
        ctx.location ??
        ctx.data.location.default()
      );
    }

    function ModeStatus(props: { sessionID?: string }) {
      const [enabled, { refetch }] = createResource(
        () => ({ sessionID: props.sessionID }),
        async (input) => {
          try {
            const mode = (await api.getMode(input, {
              location: location(input.sessionID),
            })) as {
              enabled: boolean;
            };
            return mode.enabled;
          } catch {
            return false;
          }
        },
      );
      onCleanup(api.events.on("modeChanged", () => void refetch()));

      return (
        <Show when={enabled()}>
          <text fg={ctx.theme.text.base}></text>
        </Show>
      );
    }

    ctx.keymap.layer(() => ({
      mode: "global",
      commands: [
        {
          id: "auto-review.toggle",
          title: "Toggle Auto Review",
          bind: "<leader>ctrl+r",
          palette: true,
          slash: { name: "auto-review" },
          enabled: () => {
            const route = ctx.ui.router.current();
            return (
              route.type === "home" ||
              (route.type === "session" &&
                !ctx.data.session.get(route.sessionID)?.parentID)
            );
          },
          async run() {
            const route = ctx.ui.router.current();
            if (route.type === "plugin" || switching) return;

            switching = true;
            try {
              const sessionID =
                route.type === "session" ? route.sessionID : undefined;
              await api.toggleMode(
                { sessionID },
                { location: location(sessionID) },
              );
            } catch {
              ctx.ui.toast.show({ message: "Could not switch Auto Review" });
            } finally {
              switching = false;
            }
          },
        },
      ],
      bindings: ["auto-review.toggle"],
    }));

    return ctx.ui.slot({
      append: "prompt.footer.status",
      render: (props) => <ModeStatus sessionID={props.sessionID} />,
    });
  },
});
