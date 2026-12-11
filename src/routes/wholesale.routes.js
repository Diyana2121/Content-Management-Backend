import { Router } from 'express';
import {
  listRegions, listTms, listSubChannels, getSummary, getRegion, getTm, listSitePages,getSiteTemplate
} from '../controllers/wholesale.controller.js';

const router = Router();
router.get('/regions', listRegions);
router.get('/regions/:id', getRegion);
router.get('/tms', listTms);
router.get('/tms/:id', getTm);
router.get('/sub-channels', listSubChannels);
router.get('/summary', getSummary);
router.get('/site-pages', listSitePages);
router.get('/site-template', getSiteTemplate);

export default router;