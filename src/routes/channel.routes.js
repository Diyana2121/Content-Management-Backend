import { Router } from 'express';
import { listChannels } from '../controllers/channel.controller.js';

const router = Router();
router.get('/', listChannels);

export default router;