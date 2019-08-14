import {Router} from 'express';

import requestService from './request';
import retrieveService from './retrieve';
import confirmService from './confirm';
import verifyService from './verify';
import removeService from './remove';
import dataService from './data';

const router = Router();

router.post('/request', requestService);
router.get('/retrieve', retrieveService);
router.post('/confirm', confirmService);
router.get('/confirm', confirmService);
router.post('/verify', verifyService);
router.post('/remove', removeService);

// @TODO When does this get called ???
router.post('/data', dataService);

export default router;
