import type { BotRole } from "../permissions/roles";
import type { BotContext } from "./context";

export type CommandCategory = "General" | "Admin" | "Developer";
export type ChatScope = "all" | "private" | "group";

export interface Command {
  /**
   * Command category
   */
  category: CommandCategory;

  /**
   * Command scope
   */
  chatScope?: ChatScope;

  /**
   * Description shown in /help
   */
  description: string;

  /**
   * Command execution.
   */
  execute(ctx: BotContext): Promise<void>;
  /**
   * Telegram command name
   * Example: /ping
   */
  name: string;

  /**
   * Required role.
   * Defaults to USER.
   */
  requiredRole?: BotRole;
}
