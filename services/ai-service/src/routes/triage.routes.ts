import { Router } from 'express';
import { triageSymptoms } from '../controllers/triage.controller';
import { validateRequest } from '../middleware/validation';
import { triageSchema } from '../schemas/triage.schemas';

const router = Router();

// Symptom triage endpoint
router.post('/', validateRequest(triageSchema), triageSymptoms);

export default router;
