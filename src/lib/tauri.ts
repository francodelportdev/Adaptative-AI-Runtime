import { invoke } from "@tauri-apps/api/core";
import type { HardwareInfo } from "../features/hardware/types";
import type { ModelAnalysis } from "../features/models/types";
import type { Plan } from "../features/recommender/types";

// Register each Rust command here as `name: { args; result }`
export interface Commands {
  get_hardware_info: { args: undefined; result: HardwareInfo };
  analyze_model: { args: { path: string }; result: ModelAnalysis };
  recommend_plan: { args: { modelPath: string }; result: Plan };
  evaluate_plan: { args: { modelPath: string; contextSize: number }; result: Plan };
}

type CommandName = keyof Commands & string;
type CommandDef = { args: Record<string, unknown> | undefined; result: unknown };
type Def<K extends CommandName> = Commands[K] extends CommandDef ? Commands[K] : never;

export function invokeCommand<K extends CommandName>(
  command: K,
  ...args: Def<K>["args"] extends undefined ? [] : [Def<K>["args"]]
): Promise<Def<K>["result"]> {
  return invoke<Def<K>["result"]>(command, args[0]);
}

// Tauri rejects with whatever the command serialized as its error
export function getErrorMessage(error: unknown): string | null {
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;
  if (typeof error === "object" && error !== null && "message" in error) {
    const { message } = error;
    if (typeof message === "string") return message;
  }
  return null;
}
