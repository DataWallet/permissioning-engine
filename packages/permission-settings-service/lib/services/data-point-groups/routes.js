import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getDataPointGroups} from '../use-cases/models/data-point-group';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));
router.get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId, userId} = req.user;
    const response = await getDataPointGroups({companyId, userId});
    res.json(response);
  }),
);

export default router;
