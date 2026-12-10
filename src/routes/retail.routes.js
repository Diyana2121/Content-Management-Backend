import { Router } from 'express';
import { listTerritories, listChannels, getSummary, getTerritory, getShowroomTemplate } from '../controllers/retail.controller.js';

const router = Router();
router.get('/territories', listTerritories);
router.get('/territories/:id', getTerritory);
router.get('/channels', listChannels);
router.get('/summary', getSummary);
router.get('/showroom-template', getShowroomTemplate);

export default router;