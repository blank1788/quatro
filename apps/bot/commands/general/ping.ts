import type { Command } from "../../types/command";

export const pingCommand: Command = {
  category: "General",
  description: "Check if the bot is online.",

  async execute(ctx) {
    const start = Date.now();

    const msg = await ctx.reply("🏓 Pong!");

    const ms = Date.now() - start;

    const chatId = ctx.chat?.id;

    if (!chatId) {
      return;
    }

    await ctx.api.editMessageText(chatId, msg.message_id, `🏓 Pong!\n${ms}ms`);
  },
  name: "ping",
};
