import { Router } from 'express';
import * as embeddingService from '../services/embeddingService';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { chunks } = req.body;
    const embeddings = await embeddingService.generateEmbeddings(chunks);
    res.json({ success: true, embeddings });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
