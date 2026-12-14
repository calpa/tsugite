import { expect, it } from "vitest";
import { withDemoClaim } from "../scripts/demo-claim.ts";
import { makeHarness } from "./harness.ts";

it.each(["agent-a", "agent-b"])("releases %s after a failed demo step", async (agent) => {
  const h = makeHarness();
  await expect(withDemoClaim(h.deps.fleet, agent, async () => {
    expect(h.claims.get("exp1/pipeline.db")?.agent).toBe(agent);
    throw new Error("nonzero exit");
  })).rejects.toThrow("nonzero exit");
  expect(h.claims.size).toBe(0);
});
