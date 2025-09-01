import { GameSession, InsertGameSession, Solution, InsertSolution } from '../shared/schema';

export interface IStorage {
  // Game sessions
  createGameSession(session: InsertGameSession): Promise<GameSession>;
  getGameSession(id: number): Promise<GameSession | null>;
  updateGameSession(id: number, updates: Partial<InsertGameSession>): Promise<GameSession | null>;
  deleteGameSession(id: number): Promise<boolean>;
  getAllGameSessions(): Promise<GameSession[]>;

  // Solutions
  createSolution(solution: InsertSolution): Promise<Solution>;
  getSolution(id: number): Promise<Solution | null>;
  getSolutionsBySession(sessionId: number): Promise<Solution[]>;
  deleteSolution(id: number): Promise<boolean>;
}

// In-memory storage implementation for development
export class MemStorage implements IStorage {
  private gameSessions: Map<number, GameSession> = new Map();
  private solutions: Map<number, Solution> = new Map();
  private nextGameSessionId = 1;
  private nextSolutionId = 1;

  async createGameSession(session: InsertGameSession): Promise<GameSession> {
    const newSession: GameSession = {
      id: this.nextGameSessionId++,
      ...session,
      createdAt: new Date(),
    };
    this.gameSessions.set(newSession.id, newSession);
    return newSession;
  }

  async getGameSession(id: number): Promise<GameSession | null> {
    return this.gameSessions.get(id) || null;
  }

  async updateGameSession(id: number, updates: Partial<InsertGameSession>): Promise<GameSession | null> {
    const existing = this.gameSessions.get(id);
    if (!existing) return null;

    const updated: GameSession = { ...existing, ...updates };
    this.gameSessions.set(id, updated);
    return updated;
  }

  async deleteGameSession(id: number): Promise<boolean> {
    return this.gameSessions.delete(id);
  }

  async getAllGameSessions(): Promise<GameSession[]> {
    return Array.from(this.gameSessions.values());
  }

  async createSolution(solution: InsertSolution): Promise<Solution> {
    const newSolution: Solution = {
      id: this.nextSolutionId++,
      ...solution,
      createdAt: new Date(),
    };
    this.solutions.set(newSolution.id, newSolution);
    return newSolution;
  }

  async getSolution(id: number): Promise<Solution | null> {
    return this.solutions.get(id) || null;
  }

  async getSolutionsBySession(sessionId: number): Promise<Solution[]> {
    return Array.from(this.solutions.values()).filter(s => s.sessionId === sessionId);
  }

  async deleteSolution(id: number): Promise<boolean> {
    return this.solutions.delete(id);
  }
}