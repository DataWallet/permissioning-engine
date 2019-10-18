import {Router} from 'express';
import trello from './trello';
import salesforce from './salesforce';

const router = Router();

router.use('/trello', trello);
router.use('/salesforce', salesforce);

export default router;
