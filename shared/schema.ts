import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
  username: text("username").notNull().unique(),
  email: text("email").notNull(),
  phone: text("phone"),
  website: text("website"),
  address: text("address"),
  company: text("company"),
});

export const posts = pgTable("posts", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  userId: integer("userId").notNull(),
});

export const comments = pgTable("comments", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  body: text("body").notNull(),
  postId: integer("postId").notNull(),
});

export const todos = pgTable("todos", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  completed: boolean("completed").notNull().default(false),
  userId: integer("userId").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertPostSchema = createInsertSchema(posts).omit({ id: true });
export const insertCommentSchema = createInsertSchema(comments).omit({ id: true });
export const insertTodoSchema = createInsertSchema(todos).omit({ id: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertPost = z.infer<typeof insertPostSchema>;
export type InsertComment = z.infer<typeof insertCommentSchema>;
export type InsertTodo = z.infer<typeof insertTodoSchema>;

export type User = typeof users.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type Comment = typeof comments.$inferSelect;
export type Todo = typeof todos.$inferSelect;

// Metadata schemas
export const resourceMetaSchema = z.object({
  path: z.string(),
  count: z.string(),
  description: z.string(),
  icon: z.string(), // Icon name as string (e.g., "Users", "FileText")
  color: z.string(), // Tailwind color class
});

export const routeMetaSchema = z.object({
  method: z.string(),
  path: z.string(),
  description: z.string(),
  color: z.string(), // Tailwind color class
});

export type ResourceMeta = z.infer<typeof resourceMetaSchema>;
export type RouteMeta = z.infer<typeof routeMetaSchema>;
