import { getRole } from "../../permissions/permissions";
import { BotRole } from "../../permissions/roles";
import type { Command } from "../../types/command";
import { commands } from "../";

export const helpCommand: Command = {
  category: "General",
  description: "Show all available commands.",

  async execute(ctx) {
    const role = await getRole(ctx);

    const visible = commands.filter((command) => role >= (command.requiredRole ?? BotRole.USER));

    const grouped = visible.reduce(
      (acc, command) => {
        acc[command.category] ??= [];
        acc[command.category].push(command);
        return acc;
      },
      {} as Record<string, typeof visible>,
    );

    let text = "📚 <b>Available Commands</b>\n\n";

    for (const [category, cmds] of Object.entries(grouped)) {
      text += `<b>${category}</b>\n`;

      for (const cmd of cmds) {
        text += `/${cmd.name} — <code>${cmd.description}</code>\n`;
      }

      text += "\n";
    }

    await ctx.reply(text.trim(), {
      parse_mode: "HTML",
    });
  },
  name: "help",
};
