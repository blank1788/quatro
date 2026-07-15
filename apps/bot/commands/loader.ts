import { readdir } from "node:fs/promises";
import { join } from "node:path";

import type { Command } from "../types/command";

async function loadCommandsFromFolder(folder: string): Promise<Command[]> {
  const commandsPath = join(import.meta.dirname, folder);

  const files = await readdir(commandsPath);

  const commands: Command[] = [];

  for (const file of files) {
    if (!(file.endsWith(".ts") || file.endsWith(".js"))) {
      continue;
    }

    const module = await import(join(commandsPath, file));

    const command = Object.values(module)[0] as Command;

    if (command?.execute) {
      commands.push(command);
    }
  }

  return commands;
}

export async function loadCommands() {
  return {
    admin: await loadCommandsFromFolder("admin"),
    dev: await loadCommandsFromFolder("dev"),
    general: await loadCommandsFromFolder("general"),
  };
}
