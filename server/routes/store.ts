import { Router } from 'express';
import * as chromaService from '../services/chromaService';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { embeddings } = req.body;
    const stored = await chromaService.addEmbeddings(embeddings);
    const stats = await chromaService.getStats();
    res.json({ success: true, stored, stats });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const stats = await chromaService.getStats();
    res.json({ success: true, stats });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
