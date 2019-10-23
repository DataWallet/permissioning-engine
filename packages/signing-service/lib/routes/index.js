import {Router} from 'express';

import userRoutes from './users';
import dataPointGroupRoutes from './data-point-groups';
import useCasesRoutes from './use-cases';

const router = Router();

router.use('/use-cases', useCasesRoutes);
router.use('/users', userRoutes);
router.use('/data-point-groups', dataPointGroupRoutes);

export default router;
