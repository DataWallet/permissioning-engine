import {Router} from 'express';
import jwtAuthenticate from '../utils/jwt-authenticate';
import {getWithFilters} from '../models/pending-requests';

const router = Router();

router.use(jwtAuthenticate).get('/', async (req, res) => {
  const {
    user: {companyId},
  } = req;
  const {limit, page, userId, sort, desc} = req.query;
  const allActivity = await getWithFilters({
    companyId,
    limit,
    page,
    userId,
    sort,
    desc: desc === 'true',
  });
  res.json(allActivity);
});

export default router;
