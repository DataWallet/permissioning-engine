import {Router} from 'express';
import cache from 'memory-cache';
import {CACHE_KEY} from '../strategies/jwt';

const router = Router();

router.post('/certs/invalidate', (req, res) => {
  cache.del(CACHE_KEY);
  res.sendStatus(204);
});

export default router;
