import {Router} from 'express';
import trello from './trello';

const router = Router();

router.use('/trello', trello);

export default router;
