import { Router } from 'express';
import { receiveWebhook } from '../controllers/webhook.controller';

const router = Router();

// public endpoint — no auth, secured by the unique endpoint slug
router.post('/:endpoint', receiveWebhook);

export default router;
