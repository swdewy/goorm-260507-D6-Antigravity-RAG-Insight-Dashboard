import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import newsRoutes from './routes/news';
import chunkRoutes from './routes/chunk';
import embedRoutes from './routes/embed';
import storeRoutes from './routes/store';
import searchRoutes from './routes/search';
import chatRoutes from './routes/chat';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/news', newsRoutes);
app.use('/api/chunk', chunkRoutes);
app.use('/api/embed', embedRoutes);
app.use('/api/store', storeRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/chat', chatRoutes);

app.listen(PORT, () => {
  console.log(`✅ RAG Backend running on http://localhost:${PORT}`);
});
