import { expect, it } from "vitest";
import { CliError } from "../src/cli.ts";
import { fleetDiagnostic } from "../src/diagnostic.ts";

it("keeps transport details and credentials out of single-line errors", () => {
  const secret = "synthetic-value";
  expect(fleetDiagnostic(new Error("SDK details\n" + secret))).not.toContain(secret);
  expect(fleetDiagnostic(new CliError("bad " + secret), secret)).not.toContain(secret);
  expect(fleetDiagnostic(new CliError("key-" + "z".repeat(32)))).toContain("withheld");
  expect(fleetDiagnostic(new CliError("bad\nflag"))).toBe("fleet: bad flag");
});
