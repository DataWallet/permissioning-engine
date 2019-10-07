import {Router} from 'express';
import {findSafeUser} from '../models/user';
import jwtAuthenticate from '../utils/jwt-authenticate';

const router = Router();
router.use(jwtAuthenticate).get('/', async (req, res) => {
  res.json(await findSafeUser({id: req.user.id}));
});

export default router;
