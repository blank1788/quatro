import { readdir } from "node:fs/promises";
import { join } from "node:path";

import type { Callback } from "../types/callback";

async function loadFolder(folder: string): Promise<Callback[]> {
  const callbacksPath = join(import.meta.dirname, folder);

  const files = await readdir(callbacksPath);

  const callbacks: Callback[] = [];

  for (const file of files) {
    if (!(file.endsWith(".ts") || file.endsWith(".js"))) {
      continue;
    }

    const module = await import(join(callbacksPath, file));

    const callback = module.default as Callback;

    if (!callback) {
      continue;
    }

    callbacks.push(callback);
  }

  return callbacks;
}

export async function loadCallbacks(): Promise<Callback[]> {
  return await loadFolder(".");
}
