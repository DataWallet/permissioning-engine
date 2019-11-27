import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {NewPublishedDraft} from '@datawallet/bus-stop/lib/messages/draft';
import {getAll, create, restore} from '../models/draft';
import {getAllByCompanyId} from '../models/data-display-order';
import jwtAuthenticate from '../utils/jwt-authenticate';
import {draftTransformer} from '../utils/transformers';
import {verifyPassword, findUser} from '../models/user';
import hasPermission from '../utils/has-permission';

const router = Router();
router
  .use(jwtAuthenticate)
  .get(
    '/:companyId',
    wrapRoute(async (req, res) => {
      res.json(await getAll({companyId: req.params.companyId}));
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

      const draft = await create({...rawDraft, userId: req.user.id});
      const dataDisplayOrder = await getAllByCompanyId(req.user.companyId);
      await send(
        NewPublishedDraft.serialize({
          ...draftTransformer(draft, dataDisplayOrder),
          userId: req.user.id,
          companyId: req.user.companyId,
          draftId: String(draft.id),
        }),
      );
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
      const dataDisplayOrder = await getAllByCompanyId(req.user.companyId);
      await send(
        NewPublishedDraft.serialize({
          ...draftTransformer(draft, dataDisplayOrder),
          userId: req.user.id,
          companyId: req.user.companyId,
          draftId: String(draft.id),
        }),
      );

      res.json(draft);
    }),
  );

export default router;
