import { Router } from 'express';
import { listRegions, listTms, listSubChannels, listRecords, listSitePages } from '../controllers/wholesale.controller.js';

const router = Router();
router.get('/regions', listRegions);
router.get('/tms', listTms);
router.get('/sub-channels', listSubChannels);
router.get('/records', listRecords);
router.get('/site-pages', listSitePages);

export default router;