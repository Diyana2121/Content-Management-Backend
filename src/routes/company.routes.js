import { Router } from 'express';
import { getCompany } from '../controllers/company.controller.js';

const router = Router();
router.get('/', getCompany);

export default router;