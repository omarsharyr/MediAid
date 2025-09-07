import { Router } from 'express';

const router = Router();

// OCR endpoints - to be implemented
router.post('/prescription', (req, res) => {
  res.json({
    success: false,
    message: 'OCR service not yet implemented'
  });
});

export default router;
