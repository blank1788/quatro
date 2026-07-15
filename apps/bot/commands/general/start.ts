import type { Command } from "../../types/command";

export const startCommand: Command = {
  category: "General",
  description: "Start interacting with QUATRO.",

  async execute(ctx) {
    await ctx.reply(
      `
👋 Welcome to QUATRO!

Use /help to see every available command.
      `.trim(),
    );
  },
  name: "start",
};
