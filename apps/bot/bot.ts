import { autoRetry } from "@grammyjs/auto-retry";
import { autoQuote } from "@roziscoding/grammy-autoquote";
import { Bot } from "grammy";
import { env } from "./lib/env";

export const bot = new Bot(env.BOT_TOKEN);

bot.api.config.use(autoRetry());
bot.use(
  autoQuote({
    allowSendingWithoutReply: true,
  }),
);
