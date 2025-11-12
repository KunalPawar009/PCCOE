import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const alerts = pgTable("alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(),
  severity: text("severity").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  affectedDistricts: integer("affected_districts").notNull(),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const citizenReports = pgTable("citizen_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  reportType: text("report_type").notNull(),
  description: text("description").notNull(),
  verified: text("verified").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const resources = pgTable("resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  available: integer("available").notNull(),
  total: integer("total").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const forecastData = pgTable("forecast_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  time: text("time").notNull(),
  riskLevel: real("risk_level").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertAlertSchema = createInsertSchema(alerts).omit({ id: true, createdAt: true });
export const insertCitizenReportSchema = createInsertSchema(citizenReports).omit({ id: true, createdAt: true });
export const insertResourceSchema = createInsertSchema(resources).omit({ id: true, updatedAt: true });
export const insertForecastDataSchema = createInsertSchema(forecastData).omit({ id: true, createdAt: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Alert = typeof alerts.$inferSelect;
export type CitizenReport = typeof citizenReports.$inferSelect;
export type Resource = typeof resources.$inferSelect;
export type ForecastData = typeof forecastData.$inferSelect;
export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type InsertCitizenReport = z.infer<typeof insertCitizenReportSchema>;
export type InsertResource = z.infer<typeof insertResourceSchema>;
export type InsertForecastData = z.infer<typeof insertForecastDataSchema>;
