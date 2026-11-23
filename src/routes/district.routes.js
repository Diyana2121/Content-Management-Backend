import { Router } from 'express';
import { listDistricts } from '../controllers/district.controller.js';

const router = Router();
router.get('/', listDistricts);

export default router;