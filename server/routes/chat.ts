import { Router } from 'express';
import * as chatService from '../services/chatService';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { query, topK } = req.body;
    const response = await chatService.generateRAGResponse(query, topK);
    res.json({ 
      success: true, 
      ...response
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
