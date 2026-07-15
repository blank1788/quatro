import type { Bot } from "grammy";

import { hasRole } from "../permissions/permissions";
import { BotRole } from "../permissions/roles";
import type { Command } from "../types/command";
import type { BotContext } from "../types/context";

import { loadCommands } from "./loader";

export let commands: Command[] = [];

export async function registerCommands(bot: Bot<BotContext>) {
  const { general, admin, dev } = await loadCommands();

  commands = [...general, ...admin, ...dev];

  for (const command of commands) {
    bot.command(command.name, async (ctx) => {
      const scope = command.chatScope ?? "all";

      switch (scope) {
        case "private":
          if (ctx.chat.type !== "private") {
            await ctx.reply("⛔ This command can only be used in private chats.");
            return;
          }
          break;

        case "group":
          if (ctx.chat.type !== "group" && ctx.chat.type !== "supergroup") {
            await ctx.reply("⛔ This command can only be used in groups.");
            return;
          }
          break;

        case "all":
          break;
      }

      const required = command.requiredRole ?? BotRole.USER;

      if (!(await hasRole(ctx, required))) {
        await ctx.reply("⛔ You don't have permission to use this command.");
        return;
      }

      try {
        await command.execute(ctx);
      } catch (error) {
        console.error(`Error executing /${command.name}`, error);

        await ctx.reply("❌ Something went wrong while executing this command.");
      }
    });
  }
}
