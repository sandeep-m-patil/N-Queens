import { pgTable, text, integer, jsonb, timestamp, serial } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

// Game sessions table for storing N-Queens puzzle states
export const gameSessions = pgTable('game_sessions', {
  id: serial('id').primaryKey(),
  boardSize: integer('board_size').notNull(),
  algorithmMode: text('algorithm_mode').notNull(),
  queens: jsonb('queens').notNull(),
  status: text('status').notNull(),
  solutionCount: integer('solution_count').default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Solutions table for storing found solutions
export const solutions = pgTable('solutions', {
  id: serial('id').primaryKey(),
  sessionId: integer('session_id').references(() => gameSessions.id),
  boardSize: integer('board_size').notNull(),
  queenPositions: jsonb('queen_positions').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Insert schemas for validation
export const insertGameSessionSchema = createInsertSchema(gameSessions).omit({
  id: true,
  createdAt: true,
});

export const insertSolutionSchema = createInsertSchema(solutions).omit({
  id: true,
  createdAt: true,
});

// Types
export type GameSession = typeof gameSessions.$inferSelect;
export type InsertGameSession = z.infer<typeof insertGameSessionSchema>;
export type Solution = typeof solutions.$inferSelect;
export type InsertSolution = z.infer<typeof insertSolutionSchema>;