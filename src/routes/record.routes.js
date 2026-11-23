import { Router } from 'express';
import { listRecords } from '../controllers/record.controller.js';

const router = Router();
router.get('/', listRecords);

export default router;