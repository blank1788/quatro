import type { NextFunction } from "grammy";
import { env } from "../lib/env";
import type { BotContext } from "../types/context";

export function isOwner(ctx: BotContext) {
  return ctx.from?.id === env.BOT_OWNER_ID;
}

export async function ownerOnly(ctx: BotContext, next: NextFunction) {
  if (!isOwner(ctx)) {
    await ctx.reply("⛔ This command can only be used by the bot owner.");
    return;
  }

  await next();
}
