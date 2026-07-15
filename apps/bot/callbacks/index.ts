import type { Bot } from "grammy";
import { parseCallback } from "../lib/callback";
import type { Callback } from "../types/callback";
import type { BotContext } from "../types/context";
import { loadCallbacks } from "./loader";

export const callbacks = new Map<string, Callback>();

const callbackRegex = /.+/;

export async function registerCallbacks(bot: Bot<BotContext>) {
  callbacks.clear();

  const loadedCallbacks = await loadCallbacks();

  for (const callback of loadedCallbacks) {
    if (callbacks.has(callback.prefix)) {
      throw new Error(`Duplicate callback prefix "${callback.prefix}"`);
    }

    callbacks.set(callback.prefix, callback);
  }

  console.log(`📦 Loaded ${callbacks.size} callbacks.`);

  bot.callbackQuery(callbackRegex, async (ctx) => {
    const { prefix, params } = parseCallback(ctx.callbackQuery.data);

    const callback = callbacks.get(prefix || "");

    if (!callback) {
      return ctx.answerCallbackQuery({
        text: "Unknown callback.",
      });
    }

    try {
      await callback.execute(ctx, params);
    } catch (error) {
      console.error(`Callback "${prefix}" failed.`, error);

      await ctx.answerCallbackQuery({
        show_alert: true,
        text: "Something went wrong.",
      });
    }
  });
}
