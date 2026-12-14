import { expect, it } from "vitest";
import { demoRole } from "../scripts/demo-role.ts";

it("never silently runs both acts on malformed arguments", () => {
  expect(demoRole([])).toBe("both");
  expect(demoRole(["--role=b"])).toBe("b");
  expect(demoRole(["--role", "a"])).toBe("a");
  for (const args of [["--role"], ["--role="], ["--role", "b", "--role=a"], ["--roles", "b"]]) {
    expect(() => demoRole(args)).toThrow(/role/);
  }
});
