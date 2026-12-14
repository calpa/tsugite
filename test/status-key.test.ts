import { expect, it, vi } from "vitest";
import { FleetWorkspace } from "../src/fleet.ts";

vi.mock("disk", () => ({
  Archil: class {
    disks = {
      get: async () => ({
        listObjects: async () => ({
          objects: ["agents/agent-a/status.json", "agents/agent-b/status.json"].map((key) => ({ key })),
        }),
        getObject: async () => new TextEncoder().encode(JSON.stringify({
          agent: "agent-b", machine: "laptop-1", doing: "busy", at: "2026-01-01T00:00:00Z",
        })),
      }),
    };
  },
}));

it("skips a heartbeat stored under another agent", async () => {
  const fleet = new FleetWorkspace({ apiKey: "k", region: "aws-us-east-1", diskId: "dsk-0000000000000000" });
  const onSkip = vi.fn();
  expect(await fleet.fleetStatus({ onSkip })).toHaveLength(1);
  expect(onSkip).toHaveBeenCalledWith("agents/agent-a/status.json", expect.any(String));
});
