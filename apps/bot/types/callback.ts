import type { BotContext } from "./context";

export interface Callback {
  execute(ctx: BotContext, params: string[]): unknown | Promise<unknown>;
  prefix: string;
}
