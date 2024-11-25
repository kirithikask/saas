import { Router } from 'express';
import { authenticate, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { workflowSchema } from '../validators/schemas';
import {
  createWorkflow,
  getWorkflows,
  getWorkflow,
  updateWorkflow,
  deleteWorkflow,
} from '../controllers/workflow.controller';

const router = Router();

router.use(authenticate);

router.get('/', getWorkflows);
router.post('/', requireAdmin, validate(workflowSchema), createWorkflow);
router.get('/:id', getWorkflow);
router.put('/:id', requireAdmin, validate(workflowSchema), updateWorkflow);
router.delete('/:id', requireAdmin, deleteWorkflow);

export default router;
