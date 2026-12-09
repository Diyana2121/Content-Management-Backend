import { Router } from 'express';
import { getCompany, getOverview } from '../controllers/company.controller.js';

const router = Router();
router.get('/', getCompany);
router.get('/overview', getOverview);

export default router;