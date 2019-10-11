import {Router} from 'express';

import userRoutes from './users';
import dataPointGroupRoutes from './data-point-groups';

const router = Router();

router.use('/users', userRoutes);
router.use('/data-point-groups', dataPointGroupRoutes);

export default router;
