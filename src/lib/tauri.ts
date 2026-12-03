import { invoke } from "@tauri-apps/api/core";

// Register each Rust command here as `name: { args; result }`
export interface Commands {}

type CommandName = keyof Commands & string;
type CommandDef = { args: Record<string, unknown> | undefined; result: unknown };
type Def<K extends CommandName> = Commands[K] extends CommandDef ? Commands[K] : never;

export function invokeCommand<K extends CommandName>(
  command: K,
  ...args: Def<K>["args"] extends undefined ? [] : [Def<K>["args"]]
): Promise<Def<K>["result"]> {
  return invoke<Def<K>["result"]>(command, args[0]);
}
