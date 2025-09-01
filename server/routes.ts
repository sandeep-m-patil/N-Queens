import { Router } from 'express';
import { z } from 'zod';
import { IStorage } from './storage';
import { insertGameSessionSchema, insertSolutionSchema } from '../shared/schema';

export function createRouter(storage: IStorage): Router {
  const router = Router();

  // Game Sessions endpoints
  router.post('/api/game-sessions', async (req, res) => {
    try {
      const validatedData = insertGameSessionSchema.parse(req.body);
      const session = await storage.createGameSession(validatedData);
      res.json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      console.error('Failed to create game session:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  router.get('/api/game-sessions', async (req, res) => {
    try {
      const sessions = await storage.getAllGameSessions();
      res.json(sessions);
    } catch (error) {
      console.error('Failed to get game sessions:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  router.get('/api/game-sessions/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
      }
      
      const session = await storage.getGameSession(id);
      if (!session) {
        return res.status(404).json({ error: 'Game session not found' });
      }
      
      res.json(session);
    } catch (error) {
      console.error('Failed to get game session:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  router.patch('/api/game-sessions/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
      }

      const validatedData = insertGameSessionSchema.partial().parse(req.body);
      const session = await storage.updateGameSession(id, validatedData);
      
      if (!session) {
        return res.status(404).json({ error: 'Game session not found' });
      }
      
      res.json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      console.error('Failed to update game session:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  router.delete('/api/game-sessions/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
      }
      
      const deleted = await storage.deleteGameSession(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Game session not found' });
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error('Failed to delete game session:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Solutions endpoints
  router.post('/api/solutions', async (req, res) => {
    try {
      const validatedData = insertSolutionSchema.parse(req.body);
      const solution = await storage.createSolution(validatedData);
      res.json(solution);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      console.error('Failed to create solution:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  router.get('/api/solutions/session/:sessionId', async (req, res) => {
    try {
      const sessionId = parseInt(req.params.sessionId);
      if (isNaN(sessionId)) {
        return res.status(400).json({ error: 'Invalid session ID' });
      }
      
      const solutions = await storage.getSolutionsBySession(sessionId);
      res.json(solutions);
    } catch (error) {
      console.error('Failed to get solutions:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  router.get('/api/solutions/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
      }
      
      const solution = await storage.getSolution(id);
      if (!solution) {
        return res.status(404).json({ error: 'Solution not found' });
      }
      
      res.json(solution);
    } catch (error) {
      console.error('Failed to get solution:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  router.delete('/api/solutions/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
      }
      
      const deleted = await storage.deleteSolution(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Solution not found' });
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error('Failed to delete solution:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  return router;
}