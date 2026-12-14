import { ZodError } from "zod";
import { CliError } from "./cli.ts";
import { findSecrets } from "./secrets.ts";

export function fleetDiagnostic(error: unknown, apiKey?: string): string {
  const message = error instanceof CliError ? error.message
    : error instanceof ZodError ? error.issues.map((issue) => issue.message).join("; ")
    : "Operation failed. Check connectivity, credentials and file access.";
  if ((apiKey && message.includes(apiKey)) || findSecrets(message).length) return "fleet: sensitive diagnostic withheld";
  return "fleet: " + message.replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, " ");
}
