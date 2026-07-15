import { BotRole } from "@/permissions/roles";
import type { Command } from "../../types/command";

export const clearCommand: Command = {
  category: "Admin",
  chatScope: "group",
  description: "Clear previous messages.",

  async execute(ctx) {
    const match = Array.isArray(ctx.match) ? ctx.match.join(" ") : (ctx.match ?? "");

    const count = Number.parseInt(match.trim(), 10);

    if (!Number.isInteger(count) || count < 1) {
      await ctx.reply("Usage: /clear <number>");
      return;
    }

    const currentId = ctx.message!.message_id;

    // Check the BOT's permissions
    const me = await ctx.api.getMe();
    const botMember = await ctx.api.getChatMember(ctx.chat.id, me.id);

    const canDelete =
      botMember.status === "creator" || (botMember.status === "administrator" && botMember.can_delete_messages);

    if (!canDelete) {
      await ctx.reply("❌ I don't have permission to clear messages.");
      return;
    }

    // Delete previous messages
    for (let i = 1; i <= count; i++) {
      try {
        await ctx.api.deleteMessage(ctx.chat.id, currentId - i);
      } catch (err) {
        console.error(`Couldn't clear message ${currentId - i}:`, err);
      }
    }

    try {
      await ctx.deleteMessage();
    } catch (err) {
      console.error("Couldn't clear command message:", err);
    }
  },
  name: "clear",
  requiredRole: BotRole.CHAT_ADMIN,
};
