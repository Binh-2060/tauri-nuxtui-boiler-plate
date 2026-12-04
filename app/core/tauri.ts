// core/tauri.ts
// the only place that talks to the Rust side (src-tauri/src/lib.rs)
import { invoke, isTauri } from "@tauri-apps/api/core";

// true inside the desktop window, false when the page runs in a normal browser (`pnpm dev`)
export const inTauri = () => isTauri();

// calls a #[tauri::command]. Rust returns errors as plain strings,
// so turn them into Error to keep getErrorMessage / catchError working
export async function command<T>(
  name: string,
  args?: Record<string, unknown>,
): Promise<T> {
  if (!inTauri()) throw new Error(`"${name}" needs the desktop app (run \`pnpm tauri:dev\`).`);
  try {
    return await invoke<T>(name, args);
  } catch (err) {
    throw err instanceof Error ? err : new Error(String(err));
  }
}
