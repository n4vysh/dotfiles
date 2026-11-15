import { Rpc } from "@opencode/plugin/rpc";

const input = {
  type: "object",
  properties: { sessionID: { type: "string" } },
  additionalProperties: false,
} as const;

const output = {
  type: "object",
  properties: { enabled: { type: "boolean" } },
  required: ["enabled"],
  additionalProperties: false,
} as const;

export const AutoReview = Rpc.define({
  id: "auto-review",
  methods: {
    getMode: { input, output },
    toggleMode: { input, output },
  },
  events: {
    modeChanged: {
      schema: { type: "object", additionalProperties: false },
    },
  },
} satisfies Rpc.PortableDefinition);
