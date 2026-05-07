import { Router } from 'express';
import * as chunkService from '../services/chunkService';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { text, articleId, chunkSize, chunkOverlap } = req.body;
    const chunks = await chunkService.splitText(text, articleId, { chunkSize, chunkOverlap });
    res.json({ success: true, chunks });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
