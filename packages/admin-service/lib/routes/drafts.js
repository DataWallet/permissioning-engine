import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getAll, restore} from '../models/draft';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import {verifyPassword, findUser} from '../models/user';
import hasPermission from '../utils/has-permission';
import {createAndSendDraft, sendDraft} from '../utils/drafts';

const router = Router();
router
  .use(jwtAuthenticate)
  .get(
    '/',
    wrapRoute(async (req, res) => {
      res.json(await getAll({companyId: req.user.companyId}));
    }),
  )
  .post(
    '/',
    hasPermission(['draft:deploy']),
    wrapRoute(async (req, res) => {
      const {password: potentialPassword, ...rawDraft} = req.body;
      const {password: realPassword} = await findUser({id: req.user.id});

      if (!(await verifyPassword(realPassword, potentialPassword))) {
        res.status(401).json({
          code: 401,
          error: 'Wrong password',
        });
        return;
      }

      // TODO: add raw draft validation or generate the draft here instead
      const draft = await createAndSendDraft(rawDraft, req.user);

      res.json(draft);
    }),
  )
  .post(
    '/restore',
    hasPermission(['draft:deploy']),
    wrapRoute(async (req, res) => {
      const {password: potentialPassword, versionId} = req.body;
      const {password: realPassword} = await findUser({id: req.user.id});

      if (!(await verifyPassword(realPassword, potentialPassword))) {
        res.status(401).json({
          code: 401,
          error: 'Wrong password',
        });
        return;
      }

      const draft = await restore({versionId, companyId: req.user.companyId});
      await sendDraft(draft, req.user);

      res.json(draft);
    }),
  );

export default router;
