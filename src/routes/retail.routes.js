import { Router } from 'express';
import { listTerritories, listChannels, listRecords } from '../controllers/retail.controller.js';

const router = Router();
router.get('/territories', listTerritories);
router.get('/channels', listChannels);
router.get('/records', listRecords);

export default router;