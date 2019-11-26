import {Router} from 'express';
import trello from './trello';
import salesforce from './salesforce';
import webhooks from './webhook';

const router = Router();

router.use('/trello', trello);
router.use('/salesforce', salesforce);
router.use('/custom', webhooks);

export default router;
