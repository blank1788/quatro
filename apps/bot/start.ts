import http from "node:http";
import { GrammyError, HttpError } from "grammy";
import { bot } from "./bot";
import { registerCallbacks } from "./callbacks";
import { registerCommands } from "./commands";
import { logger } from "./middleware/logger";

async function main() {
  bot.use(logger);
  registerCommands(bot);
  registerCallbacks(bot);

  console.log("🤖 Starting QUATRO Bot...");
  await http
    .createServer((_, res) => {
      res.writeHead(200);
      res.end("OK");
    })
    .listen(process.env.PORT || 3000);
  await bot.start({
    onStart(botInfo) {
      console.log(`✅ Started as @${botInfo.username}`);
    },
  });

  bot.catch((err) => {
    const ctx = err.ctx;
    console.error(`Error while handling update ${ctx.update.update_id}:`);
    const e = err.error;
    if (e instanceof GrammyError) {
      console.error("Error in request:", e.description);
    } else if (e instanceof HttpError) {
      console.error("Could not contact Telegram:", e);
    } else {
      console.error("Unknown error:", e);
    }
  });

  process.once("SIGINT", () => bot.stop());
  process.once("SIGTERM", () => bot.stop());
}

main();
