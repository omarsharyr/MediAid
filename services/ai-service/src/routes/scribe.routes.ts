import { Router } from 'express';

const router = Router();

// AI scribe endpoints - to be implemented
router.post('/generate', (req, res) => {
  res.json({
    success: false,
    message: 'AI scribe service not yet implemented'
  });
});

export default router;
