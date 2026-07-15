import { config } from "dotenv";
import { z } from "zod";

config({ path: ".env" });

const schema = z.object({
  BOT_ADMIN_IDS: z.string().transform((v) =>
    v
      .split(",")
      .map((id) => Number(id.trim()))
      .filter(Boolean),
  ),
  BOT_MODE: z.enum(["work", "goofy"]).default("work"),
  BOT_OWNER_ID: z.coerce.number(),
  BOT_TOKEN: z.string().min(1),
});

export const env = schema.parse(process.env);
