import { pgTable, text, serial, integer, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const paymentStatusEnum = pgEnum("payment_status", ["pending", "approved", "rejected"]);

export const paymentRequestsTable = pgTable("payment_requests", {
  id: serial("id").primaryKey(),
  telegramUser: text("telegram_user").notNull(),
  plan: text("plan").notNull(),
  paymentMethod: text("payment_method").notNull(),
  trxId: text("trx_id").notNull(),
  amount: integer("amount").notNull(),
  status: paymentStatusEnum("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertPaymentRequestSchema = createInsertSchema(paymentRequestsTable).omit({ id: true, status: true, createdAt: true });
export type InsertPaymentRequest = z.infer<typeof insertPaymentRequestSchema>;
export type PaymentRequest = typeof paymentRequestsTable.$inferSelect;

export const membersTable = pgTable("members", {
  id: serial("id").primaryKey(),
  telegramUser: text("telegram_user").notNull(),
  plan: text("plan").notNull(),
  approvedAt: timestamp("approved_at").defaultNow().notNull(),
});

export const insertMemberSchema = createInsertSchema(membersTable).omit({ id: true, approvedAt: true });
export type InsertMember = z.infer<typeof insertMemberSchema>;
export type Member = typeof membersTable.$inferSelect;

export const carouselImagesTable = pgTable("carousel_images", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  label: text("label").notNull().default(""),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCarouselImageSchema = createInsertSchema(carouselImagesTable).omit({ id: true, createdAt: true });
export type InsertCarouselImage = z.infer<typeof insertCarouselImageSchema>;
export type CarouselImage = typeof carouselImagesTable.$inferSelect;

export const siteConfigTable = pgTable("site_config", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export type SiteConfig = typeof siteConfigTable.$inferSelect;
