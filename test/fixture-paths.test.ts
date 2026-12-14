import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it.each(["disk-bench", "disk-check", "sandbox-check"])("scopes scratch paths in %s to the run", (name) => {
  const source = readFileSync(`scripts/validation/${name}.mjs`, "utf8");
  expect(source).toContain("const runId = randomUUID()");
  const paths = source.match(/(?:workspace|memory)\/[^\s"'`]+/g) ?? [];
  expect(paths.length).toBeGreaterThan(0);
  for (const path of paths) expect(path).toContain("validation-${runId}-");
});
