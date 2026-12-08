import { Router } from 'express';
import companyRoutes from './company.routes.js';
import districtRoutes from './district.routes.js';
import retailRoutes from './retail.routes.js';
import wholesaleRoutes from './wholesale.routes.js';

const router = Router();

router.use('/company', companyRoutes);
router.use('/districts', districtRoutes);
router.use('/retail', retailRoutes);
router.use('/wholesale', wholesaleRoutes);

export default router;