import { Router } from 'express';
import * as chromaService from '../services/chromaService';
import * as embeddingService from '../services/embeddingService';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { query, topK } = req.body;
    const queryVector = await embeddingService.generateQueryEmbedding(query);
    const results = await chromaService.querySimilarity(queryVector, topK);
    res.json({ success: true, results, queryVector });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
