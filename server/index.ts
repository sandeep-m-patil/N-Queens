import express from 'express';
import { createRouter } from './routes';
import { MemStorage } from './storage';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function createServer() {
  const app = express();
  const storage = new MemStorage();

  // Body parsing middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API routes
  app.use(createRouter(storage));

  // Serve static files in production
  if (process.env.NODE_ENV === 'production') {
    const publicPath = resolve(__dirname, '..', 'dist', 'public');
    app.use(express.static(publicPath));
    
    // Handle client-side routing
    app.get('*', (req, res) => {
      res.sendFile(resolve(publicPath, 'index.html'));
    });
  } else {
    // Development mode - serve built frontend if available
    try {
      const distPath = resolve(__dirname, '..', 'dist', 'public');
      console.log('Attempting to serve frontend from:', distPath);
      
      app.use(express.static(distPath));
      
      // Handle client-side routing  
      app.get('*', (req, res) => {
        if (req.path.startsWith('/api')) {
          return res.status(404).json({ error: 'API endpoint not found' });
        }
        
        const indexPath = resolve(distPath, 'index.html');
        try {
          res.sendFile(indexPath);
        } catch (error) {
          res.send(`
            <!DOCTYPE html>
            <html>
            <head><title>N-Queens Visualizer</title></head>
            <body>
              <h1>N-Queens Backend is Running!</h1>
              <p>Frontend build not found. Run the build first.</p>
              <p>API available at <a href="/api/game-sessions">/api/game-sessions</a></p>
            </body>
            </html>
          `);
        }
      });
      
      console.log('Frontend serving configured');
    } catch (error) {
      console.error('Error setting up frontend serving:', error);
    }
  }

  return app;
}

const port = process.env.PORT || 5000;

createServer()
  .then((app) => {
    app.listen(port, '0.0.0.0', () => {
      console.log(`Server running on http://0.0.0.0:${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });