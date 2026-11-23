import { Router } from 'express';
import { listTerritories } from '../controllers/territory.controller.js';

const router = Router();
router.get('/', listTerritories);

export default router;