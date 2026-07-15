import type { NextFunction } from "grammy";

import { env } from "../lib/env";
import type { BotContext } from "../types/context";
import { BotRole } from "./roles";

export async function getRole(ctx: BotContext): Promise<BotRole> {
  const id = ctx.from?.id;

  if (!id) {
    return BotRole.USER;
  }

  // Bot Owner
  if (id === env.BOT_OWNER_ID) {
    return BotRole.BOT_OWNER;
  }

  // Bot Admin
  if (env.BOT_ADMIN_IDS.includes(id)) {
    return BotRole.BOT_ADMIN;
  }

  // Private chats don't have chat admins
  if (!ctx.chat || ctx.chat.type === "private") {
    return BotRole.USER;
  }

  const member = await ctx.api.getChatMember(ctx.chat.id, id);

  switch (member.status) {
    case "creator":
      return BotRole.CHAT_OWNER;

    case "administrator":
      return BotRole.CHAT_ADMIN;

    default:
      return BotRole.USER;
  }
}

export async function hasRole(ctx: BotContext, required: BotRole = BotRole.USER): Promise<boolean> {
  const role = await getRole(ctx);

  return role >= required;
}

export function requireRole(required: BotRole = BotRole.USER) {
  return async (ctx: BotContext, next: NextFunction) => {
    // Ignore updates that aren't command messages
    if (
      !(
        ctx.message?.text &&
        ctx.message.entities?.some((entity) => entity.type === "bot_command" && entity.offset === 0)
      )
    ) {
      return next();
    }

    if (!(await hasRole(ctx, required))) {
      await ctx.reply("⛔ You don't have permission to use this command.");
      return;
    }

    await next();
  };
}
