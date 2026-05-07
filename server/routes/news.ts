import { Router } from 'express';
import * as newsService from '../services/newsService';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const query = req.query.q as string || 'AI';
    const articles = await newsService.getNews(query);
    res.json({ success: true, articles });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
