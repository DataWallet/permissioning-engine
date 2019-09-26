import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {createRole, addAccountToRole} from '../services/rbac';

const router = Router();

router.post(
  '/roles',
  wrapRoute(async (req, res) => {
    const {name, description} = req.body;
    await createRole(name, description);
    res.status(201).send();
  }),
);

router.post(
  '/roles/:role/accounts/:account',
  wrapRoute(async (req, res) => {
    const {role, account} = req.params;
    await addAccountToRole(role, account);
    res.status(201).send();
  }),
);

export default router;
