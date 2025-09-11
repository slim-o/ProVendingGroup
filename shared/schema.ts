import { pgTable, text, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const waitlistSubmissions = pgTable("waitlist_submissions", {
  id: varchar("id").primaryKey().default("gen_random_uuid()"),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  location: text("location"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default("gen_random_uuid()"),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  location: text("location"),
  message: text("message").notNull(),
  callback: boolean("callback").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertWaitlistSubmissionSchema = createInsertSchema(waitlistSubmissions).omit({
  id: true,
  createdAt: true,
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
});

export type InsertWaitlistSubmission = z.infer<typeof insertWaitlistSubmissionSchema>;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type WaitlistSubmission = typeof waitlistSubmissions.$inferSelect;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
