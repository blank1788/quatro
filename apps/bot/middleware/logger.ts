import type { BotContext } from "../types/context";

export async function logger(ctx: BotContext, next: () => Promise<void>) {
  const user = ctx.from?.username ?? ctx.from?.first_name ?? "Unknown";

  const chat = ctx.chat?.type ?? "unknown";

  const update = Object.keys(ctx.update).join(", ");

  const text = ctx.message?.text;

  const action = text?.startsWith("/")
    ? text.split(" ")[0]
    : text
      ? `"${text}"`
      : ctx.msg?.caption
        ? `[caption] ${ctx.msg.caption}`
        : `[${Object.keys(ctx.message ?? {}).join(", ")}]`;

  console.log(
    `👤 ${user} | 🆔 ${ctx.from?.id} | 💬 ${chat} | 📦 ${update} | ⚡ ${action} | 🕒 ${new Date().toLocaleTimeString()}`,
  );

  await next();
}
