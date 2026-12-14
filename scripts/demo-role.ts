export function demoRole(args: readonly string[]): "a" | "b" | "both" {
  if (args.length === 0) return "both";
  const value = args.length === 2 && args[0] === "--role"
    ? args[1]
    : args.length === 1 && args[0]?.startsWith("--role=") ? args[0].slice(7) : undefined;
  if (value === "a" || value === "b" || value === "both") return value;
  throw new Error("Expected a single --role a, --role b or --role both");
}
