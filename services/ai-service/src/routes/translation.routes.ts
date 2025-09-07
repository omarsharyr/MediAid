import { Router } from 'express';

const router = Router();

// Translation endpoints - to be implemented
router.post('/', (req, res) => {
  res.json({
    success: false,
    message: 'Translation service not yet implemented'
  });
});

export default router;
