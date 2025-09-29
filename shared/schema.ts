import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table - expanded with TreeLLM specific fields
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  fullName: text("full_name"),
  role: text("role").notNull().default("user"), // user, admin, moderator
  level: integer("level").notNull().default(1),
  xp: integer("xp").notNull().default(0),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

// Trees table
export const trees = pgTable("trees", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  species: text("species"),
  commonName: text("common_name"),
  scientificName: text("scientific_name"),
  status: text("status").notNull().default("unknown"), // healthy, warning, danger, unknown
  healthScore: integer("health_score"), // 1-100
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  address: text("address"),
  description: text("description"),
  plantedDate: timestamp("planted_date"),
  lastInspection: timestamp("last_inspection"),
  userId: varchar("user_id").references(() => users.id),
  isPublic: boolean("is_public").notNull().default(true),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

// Tree photos table
export const treePhotos = pgTable("tree_photos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  treeId: varchar("tree_id").references(() => trees.id, { onDelete: "cascade" }), // Nullable - фото может быть загружено без привязки к дереву
  userId: varchar("user_id").notNull().references(() => users.id),
  photoUrl: text("photo_url").notNull(),
  description: text("description"),
  tags: text("tags").array(), // disease, flowers, fruit, etc
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

// AI analysis results
export const aiAnalyses = pgTable("ai_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  photoId: varchar("photo_id").notNull().references(() => treePhotos.id, { onDelete: "cascade" }),
  treeId: varchar("tree_id").references(() => trees.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  analysisType: text("analysis_type").notNull(), // species_identification, health_assessment, disease_detection
  confidence: decimal("confidence", { precision: 5, scale: 4 }), // 0.0-1.0
  result: json("result").notNull(), // Structured analysis results
  recommendations: text("recommendations").array(),
  model: text("model").notNull().default("gigachat"), // gigachat, openai, etc
  processingTime: integer("processing_time"), // milliseconds
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

// Challenges table
export const challenges = pgTable("challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // photography, planting, care, education
  difficulty: text("difficulty").notNull(), // easy, medium, hard
  points: integer("points").notNull().default(0),
  maxProgress: integer("max_progress").notNull().default(1),
  startDate: timestamp("start_date").notNull().default(sql`now()`),
  endDate: timestamp("end_date"),
  isActive: boolean("is_active").notNull().default(true),
  requirements: json("requirements"), // Challenge specific requirements
  createdBy: varchar("created_by").references(() => users.id),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

// User challenge progress
export const userChallenges = pgTable("user_challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  challengeId: varchar("challenge_id").notNull().references(() => challenges.id, { onDelete: "cascade" }),
  progress: integer("progress").notNull().default(0),
  isCompleted: boolean("is_completed").notNull().default(false),
  completedAt: timestamp("completed_at"),
  joinedAt: timestamp("joined_at").notNull().default(sql`now()`),
});

// Chat messages with TreeLLM assistant
export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sessionId: varchar("session_id").notNull(), // Chat session grouping
  role: text("role").notNull(), // user, assistant
  content: text("content").notNull(),
  attachments: json("attachments"), // photo urls, etc
  model: text("model").default("gigachat"),
  tokenCount: integer("token_count"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

// Insert schemas for all tables
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTreeSchema = createInsertSchema(trees).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTreePhotoSchema = createInsertSchema(treePhotos).omit({
  id: true,
  createdAt: true,
});

export const insertAiAnalysisSchema = createInsertSchema(aiAnalyses).omit({
  id: true,
  createdAt: true,
});

export const insertChallengeSchema = createInsertSchema(challenges).omit({
  id: true,
  createdAt: true,
});

export const insertUserChallengeSchema = createInsertSchema(userChallenges).omit({
  id: true,
  joinedAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

// Type exports
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertTree = z.infer<typeof insertTreeSchema>;
export type Tree = typeof trees.$inferSelect;

export type InsertTreePhoto = z.infer<typeof insertTreePhotoSchema>;
export type TreePhoto = typeof treePhotos.$inferSelect;

export type InsertAiAnalysis = z.infer<typeof insertAiAnalysisSchema>;
export type AiAnalysis = typeof aiAnalyses.$inferSelect;

export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type Challenge = typeof challenges.$inferSelect;

export type InsertUserChallenge = z.infer<typeof insertUserChallengeSchema>;
export type UserChallenge = typeof userChallenges.$inferSelect;

export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;

// Additional type definitions
export type TreeStatus = "healthy" | "warning" | "danger" | "unknown";
export type ChallengeCategory = "photography" | "planting" | "care" | "education";
export type ChallengeDifficulty = "easy" | "medium" | "hard";
export type MessageRole = "user" | "assistant";
