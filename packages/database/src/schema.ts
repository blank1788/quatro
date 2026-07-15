import { boolean, index, integer, pgTable, primaryKey, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  banExpires: timestamp("ban_expires"),
  banned: boolean("banned").default(false),
  banReason: text("ban_reason"),
  bio: text("bio"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  department: text("department"),
  displayUsername: text("display_username"),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  id: text("id").primaryKey(),
  image: text("image"),
  lastSeen: timestamp("last_seen"),
  location: text("location"),
  name: text("name").notNull(),
  position: text("position"),
  role: text("role"),
  status: text("status").default("offline").notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  username: text("username").unique(),
  website: text("website"),
});

export const session = pgTable(
  "session",
  {
    createdAt: timestamp("created_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    id: text("id").primaryKey(),
    impersonatedBy: text("impersonated_by"),
    ipAddress: text("ip_address"),
    token: text("token").notNull().unique(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("session_userId_idx").on(table.userId)],
);

export const project = pgTable("project", {
  createdAt: timestamp("created_at").defaultNow().notNull(),

  createdById: text("created_by_id")
    .notNull()
    .references(() => user.id),

  description: text("description"),

  dueDate: timestamp("due_date"),
  id: text("id").primaryKey(),

  name: varchar("name", { length: 255 }).notNull(),

  priority: varchar("priority", { length: 32 }).notNull().default("medium"),

  startDate: timestamp("start_date"),

  status: varchar("status", { length: 32 }).notNull().default("on_hold"),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const projectMember = pgTable(
  "project_member",
  {
    joinedAt: timestamp("joined_at").defaultNow().notNull(),
    projectId: text("project_id")
      .notNull()
      .references(() => project.id, {
        onDelete: "cascade",
      }),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, {
        onDelete: "cascade",
      }),
  },
  (table) => [
    primaryKey({
      columns: [table.projectId, table.userId],
    }),
    index("project_member_user_id_idx").on(table.userId),
  ],
);

export const task = pgTable(
  "task",
  {
    createdAt: timestamp("created_at").defaultNow().notNull(),

    createdById: text("created_by_id")
      .notNull()
      .references(() => user.id),

    description: text("description"),

    dueDate: timestamp("due_date"),
    id: text("id").primaryKey(),

    order: integer("order").notNull().default(0),

    priority: varchar("priority", { length: 32 }).notNull().default("medium"),

    projectId: text("project_id")
      .notNull()
      .references(() => project.id, {
        onDelete: "cascade",
      }),

    startDate: timestamp("start_date"),

    status: varchar("status", { length: 32 }).notNull().default("todo"),

    title: varchar("title", { length: 255 }).notNull(),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [index("task_project_id_idx").on(table.projectId)],
);

export const taskAssignee = pgTable(
  "task_assignee",
  {
    assignedAt: timestamp("assigned_at").defaultNow().notNull(),
    taskId: text("task_id")
      .notNull()
      .references(() => task.id, {
        onDelete: "cascade",
      }),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, {
        onDelete: "cascade",
      }),
  },
  (table) => [
    primaryKey({
      columns: [table.taskId, table.userId],
    }),
    index("task_assignee_user_id_idx").on(table.userId),
  ],
);

export const account = pgTable(
  "account",
  {
    accessToken: text("access_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    accountId: text("account_id").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    id: text("id").primaryKey(),
    idToken: text("id_token"),
    password: text("password"),
    providerId: text("provider_id").notNull(),
    refreshToken: text("refresh_token"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("account_userId_idx").on(table.userId)],
);

export const verification = pgTable(
  "verification",
  {
    createdAt: timestamp("created_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    value: text("value").notNull(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);

export const passkey = pgTable(
  "passkey",
  {
    aaguid: text("aaguid"),
    backedUp: boolean("backed_up").notNull(),
    counter: integer("counter").notNull(),
    createdAt: timestamp("created_at"),
    credentialID: text("credential_id").notNull(),
    deviceType: text("device_type").notNull(),
    id: text("id").primaryKey(),
    name: text("name"),
    publicKey: text("public_key").notNull(),
    transports: text("transports"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("passkey_userId_idx").on(table.userId), index("passkey_credentialID_idx").on(table.credentialID)],
);

export const apikey = pgTable(
  "apikey",
  {
    createdAt: timestamp("created_at").notNull(),
    enabled: boolean("enabled").default(true),
    expiresAt: timestamp("expires_at"),
    id: text("id").primaryKey(),
    key: text("key").notNull(),
    lastRefillAt: timestamp("last_refill_at"),
    lastRequest: timestamp("last_request"),
    metadata: text("metadata"),
    name: text("name"),
    permissions: text("permissions"),
    prefix: text("prefix"),
    rateLimitEnabled: boolean("rate_limit_enabled").default(true),
    rateLimitMax: integer("rate_limit_max").default(10),
    rateLimitTimeWindow: integer("rate_limit_time_window").default(86_400_000),
    refillAmount: integer("refill_amount"),
    refillInterval: integer("refill_interval"),
    remaining: integer("remaining"),
    requestCount: integer("request_count").default(0),
    start: text("start"),
    updatedAt: timestamp("updated_at").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("apikey_key_idx").on(table.key), index("apikey_userId_idx").on(table.userId)],
);
