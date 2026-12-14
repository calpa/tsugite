import { expect, it, vi } from "vitest";
import { FleetWorkspace } from "../src/fleet.ts";

const getObject = vi.hoisted(() => vi.fn());
vi.mock("disk", () => ({
  Archil: class {
    disks = { get: async () => ({ getObject }) };
  },
}));

it("distinguishes absent claims from failed reads and invalid records", async () => {
  const fleet = new FleetWorkspace({ apiKey: "k", region: "aws-us-east-1", diskId: "dsk-0000000000000000" });
  getObject.mockRejectedValueOnce(new Error("timeout"));
  await expect(fleet.artifactOwner("db")).rejects.toThrow("timeout");
  for (const body of ["{", "{}", JSON.stringify({ path: "other", agent: "agent-a", acquiredAt: "2026-01-01T00:00:00Z" })]) {
    getObject.mockResolvedValueOnce(new TextEncoder().encode(body));
    await expect(fleet.artifactOwner("db")).rejects.toThrow(/Invalid ownership/);
  }
  getObject.mockRejectedValueOnce(Object.assign(new Error("missing"), { code: "NoSuchKey" }));
  await expect(fleet.artifactOwner("db")).resolves.toBeNull();
});
