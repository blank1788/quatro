import { bot } from "../bot";
import type { Callback } from "../types/callback";

const shutdownCallback: Callback = {
  async execute(ctx, [action, ownerId]) {
    if (ctx.from?.id !== Number(ownerId)) {
      await ctx.answerCallbackQuery({
        show_alert: true,
        text: "❌ This isn't your button.",
      });

      return;
    }

    if (action === "cancel") {
      await ctx.answerCallbackQuery();

      await ctx.editMessageText("✅ Shutdown cancelled.");

      return;
    }

    await ctx.answerCallbackQuery();

    await ctx.editMessageText("<b>🛑 QUATRO is shutting down...</b>", {
      parse_mode: "HTML",
    });

    setTimeout(() => {
      bot.stop();
      console.log("🛑 Bot is offline");
      process.exit(0);
    }, 500);
  },
  prefix: "shutdown",
};

export default shutdownCallback;
