import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const cmsContent = pgTable("cms_content", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  type: varchar("type", { length: 20 }).notNull(), // 'text', 'textarea', 'url'
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertCmsContentSchema = createInsertSchema(cmsContent).omit({
  updatedAt: true,
});

export type InsertCmsContent = z.infer<typeof insertCmsContentSchema>;
export type CmsContent = typeof cmsContent.$inferSelect;