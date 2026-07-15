import type { Bot } from "grammy";
import type { BotContext } from "../types/context";

export function registerMessageHandlers(bot: Bot<BotContext>) {
  bot.on("message:text", async (ctx) => {
    await console.log(ctx.message.text);
  });
  bot.catch((err) => {
    console.error(err);
  });
}
