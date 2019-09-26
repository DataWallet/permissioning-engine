import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {setUserIdentity} from '../services/rbac';

const router = Router();

router.post(
  '/',
  wrapRoute(async (req, res) => {
    const {user, address, disabled} = req.body;
    await setUserIdentity(user, address, disabled);
    res.status(201).send();
  }),
);

export default router;
