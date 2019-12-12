import {Router} from 'express';
import jwtAuthenticate from '../utils/jwt-authenticate';
import {getUserActivity} from '../models/user-activity';

const router = Router();

router.use(jwtAuthenticate).get('/', async (req, res) => {
  const {
    user: {companyId},
  } = req;
  const {limit, page, userId, sort, desc} = req.query;
  const allActivity = await getUserActivity({
    companyId,
    limit,
    page,
    userId,
    sort,
    desc: desc === 'true',
  });
  console.log('> ', allActivity);
  res.json(allActivity);
});

export default router;
