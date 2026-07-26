import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const attendance = sqliteTable("attendance", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  groupName: text("group_name").notNull().default(""),
  attendeeCount: integer("attendee_count").notNull().default(1),
  serviceDate: text("service_date").notNull().default("2026-07-26"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const prayerRequests = sqliteTable("prayer_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().default(""),
  contact: text("contact").notNull().default(""),
  request: text("request").notNull(),
  privacy: text("privacy").notNull().default("pastoral"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
