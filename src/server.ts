
import express from 'express';
import dotenv from 'dotenv';
import { corsMiddleware } from './middleware/cors.js';
import { errorHandler } from './middleware/errorHandler.js';
import gameRoutes from './routes/game.js';
import engineRoutes from './routes/engine.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(corsMiddleware);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// API routes
app.use('/api/game', gameRoutes);
app.use('/api/engine', engineRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server (for local development)
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Chess Review API server running on port ${PORT}`);
  });
}

// Export for Vercel
export default app;