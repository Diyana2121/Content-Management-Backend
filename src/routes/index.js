import { Router } from 'express';
import territoryRoutes from './territory.routes.js';
import districtRoutes from './district.routes.js';
import channelRoutes from './channel.routes.js';
import recordRoutes from './record.routes.js';

const router = Router();

router.use('/territories', territoryRoutes);
router.use('/districts', districtRoutes);
router.use('/channels', channelRoutes);
router.use('/records', recordRoutes);

export default router;