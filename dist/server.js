import express from 'express';
import dotenv from 'dotenv';
import { corsMiddleware } from './middleware/cors.js';
import { errorHandler } from './middleware/errorHandler.js';
import gameRoutes from './routes/game.js';
import engineRoutes from './routes/engine.js';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;
app.use(express.json());
app.use(corsMiddleware);
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});
app.use('/api/game', gameRoutes);
app.use('/api/engine', engineRoutes);
app.use(errorHandler);
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Chess Review API server running on port ${PORT}`);
    });
}
export default app;
//# sourceMappingURL=server.js.map