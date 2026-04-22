import express from 'express';
import cors from 'cors';
// import 'express-async-errors';
import { config } from './config';
import authRoutes from './routes/auth';
import bilanRoutes from './routes/bilan';
import productRoutes from './routes/product';
import userRoutes from './routes/user';
import communityRoutes from './routes/community';

const app = express();

// Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      const allowed = config.frontendOrigins;
      if (!origin) {
        callback(null, true);
        return;
      }
      if (allowed.includes(origin)) {
        callback(null, origin);
        return;
      }
      callback(null, false);
    },
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/bilans', bilanRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', communityRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

const PORT = config.port;

// Middleware pour gérer les erreurs async
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`Environment: ${config.nodeEnv}`);
});

export default app;
