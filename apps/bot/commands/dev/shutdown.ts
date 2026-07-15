import { InlineKeyboard } from "grammy";

import { callback } from "../../lib/callback";
import { BotRole } from "../../permissions/roles";
import type { Command } from "../../types/command";

export const shutdownCommand: Command = {
  category: "Developer",
  description: "Shutdown the bot.",

  async execute(ctx) {
    const userId = ctx.from?.id;

    if (!userId) {
      return;
    }
    const keyboard = new InlineKeyboard()
      .text("✅ Kill 'em", callback("shutdown", "confirm", userId))
      .text("❌ Cancel", callback("shutdown", "cancel", userId));

    await ctx.reply(
      `
<b>🛑 Shutdown QUATRO?</b>

Pweaseee don't kill meeeeeee
      `.trim(),
      {
        parse_mode: "HTML",
        reply_markup: keyboard,
      },
    );
  },
  name: "shutdown",
  requiredRole: BotRole.BOT_OWNER,
};
