import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Orders table - tracks Stripe purchases
export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  customerEmail: varchar("customerEmail", { length: 320 }),
  customerName: text("customerName"),
  productId: varchar("productId", { length: 128 }).notNull(),
  productName: text("productName").notNull(),
  amountPaid: int("amountPaid").notNull(), // in cents
  stripeSessionId: varchar("stripeSessionId", { length: 256 }),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 256 }),
  status: mysqlEnum("status", ["pending", "completed", "failed"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

// Leads do diagnóstico
export const diagnosticoLeads = mysqlTable("diagnostico_leads", {
  id: int("id").autoincrement().primaryKey(),
  nome: text("nome").notNull(),
  telefone: varchar("telefone", { length: 32 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  scoreTotal: int("scoreTotal").notNull(),
  perfil: varchar("perfil", { length: 32 }).notNull(), // 'risco' | 'transicao' | 'elevare'
  scoreRecepcao: int("scoreRecepcao"),
  scoreConsulta: int("scoreConsulta"),
  scorePosAtendimento: int("scorePosAtendimento"),
  scoreEquipe: int("scoreEquipe"),
  webhookUrl: text("webhookUrl"), // URL do Zapier para enviar dados
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DiagnosticoLead = typeof diagnosticoLeads.$inferSelect;
export type InsertDiagnosticoLead = typeof diagnosticoLeads.$inferInsert;

// Leads do popup (formulário de lead magnet)
export const popupLeads = mysqlTable("popup_leads", {
  id: int("id").autoincrement().primaryKey(),
  nome: text("nome").notNull(),
  telefone: varchar("telefone", { length: 32 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PopupLead = typeof popupLeads.$inferSelect;
export type InsertPopupLead = typeof popupLeads.$inferInsert;

// Configuração de webhooks
export const webhookConfig = mysqlTable("webhook_config", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(), // ex: 'zapier_leads'
  url: text("url").notNull(), // URL do webhook
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WebhookConfig = typeof webhookConfig.$inferSelect;
export type InsertWebhookConfig = typeof webhookConfig.$inferInsert;