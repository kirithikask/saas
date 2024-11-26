import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db';

import authRoutes from './routes/auth.routes';
import workflowRoutes from './routes/workflow.routes';
import webhookRoutes from './routes/webhook.routes';
import logsRoutes from './routes/logs.routes';

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

// tighter rate limit on webhook ingestion to prevent abuse
const webhookLimiter = rateLimit({ windowMs: 60_000, max: 200 });
app.use('/api/webhooks', webhookLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/workflows', workflowRoutes);
app.use('/api/webhooks', webhookRoutes);
app.use('/api/logs', logsRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
});

export default app;
