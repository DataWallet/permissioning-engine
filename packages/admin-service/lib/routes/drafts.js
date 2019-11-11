import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {NewPublishedDraft} from '@datawallet/bus-stop/lib/messages/draft';
import {getAll, create, restore} from '../models/draft';
import {getAllByCompanyId} from '../models/data-display-order';
import jwtAuthenticate from '../utils/jwt-authenticate';
import {draftTransformer} from '../utils/transformers';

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
    wrapRoute(async (req, res) => {
      const draft = await create(req.body);
      const dataDisplayOrder = await getAllByCompanyId(req.user.companyId);
      await send(
        NewPublishedDraft.serialize({
          ...draftTransformer(draft, dataDisplayOrder),
          userId: req.user.id,
          companyId: req.user.companyId,
        }),
      );
      res.json(draft);
    }),
  )
  .post(
    '/restore',
    wrapRoute(async (req, res) => {
      const draft = await restore({...req.body, companyId: req.user.companyId});
      const dataDisplayOrder = await getAllByCompanyId(req.user.companyId);
      await send(
        NewPublishedDraft.serialize({
          ...draftTransformer(draft, dataDisplayOrder),
          userId: req.user.id,
          companyId: req.user.companyId,
        }),
      );

      res.json(draft);
    }),
  );

export default router;
