import type { FleetLike } from "../src/objects.ts";

export async function withDemoClaim(
  fleet: Pick<FleetLike, "claimArtifact" | "releaseArtifact">,
  agent: string,
  work: () => Promise<void>,
): Promise<void> {
  const path = "exp1/pipeline.db";
  const claim = await fleet.claimArtifact(path, agent);
  if (!claim.acquired) throw new Error(`pipeline.db is already owned by ${claim.owner?.agent ?? "unknown"}`);
  try {
    await work();
  } finally {
    if (!(await fleet.releaseArtifact(path, agent))) throw new Error("Could not release pipeline.db");
  }
}
