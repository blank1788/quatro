export enum BotRole {
  USER = 0,

  CHAT_ADMIN = 10,

  CHAT_OWNER = 20,

  BOT_ADMIN = 30,

  BOT_OWNER = 40,
}

export function roleName(role: BotRole) {
  switch (role) {
    case BotRole.BOT_OWNER:
      return "Bot Owner";

    case BotRole.BOT_ADMIN:
      return "Bot Admin";

    case BotRole.CHAT_OWNER:
      return "Chat Owner";

    case BotRole.CHAT_ADMIN:
      return "Chat Admin";

    default:
      return "User";
  }
}
