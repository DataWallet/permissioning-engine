import {Router} from 'express';
import {getAll, getOne} from '../services/database/models/user';

const router = Router();

router.get('/', async (req, res) => {
  const users = await getAll();
  res.json(users);
});

router.get('/:userId', async (req, res) => {
  const user = await getOne(req.params.userId);
  res.json(user);
});

export default router;
