import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { getLogs, getLogById } from '../controllers/logs.controller';

const router = Router();

router.use(authenticate);

router.get('/workflow/:workflowId', getLogs);
router.get('/:id', getLogById);

export default router;
