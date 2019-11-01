import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {NewPublishedDraft} from '@datawallet/bus-stop/lib/messages/draft';
import {getAll, create, restore} from '../models/draft';
import jwtAuthenticate from '../utils/jwt-authenticate';

/**
 *
 * @param {import('../models/draft').Draft} pgDraft
 */
function happyCosmosDraft(pgDraft) {
  const draftJson = {...pgDraft.draftJson};
  draftJson.categories = draftJson.categories.map(c => ({
    ...c,
    name: c.title,
  }));
  draftJson.dataPointGroups = draftJson.dataPointGroups.map(d => ({
    ...d,
    name: d.title,
  }));

  return draftJson;
}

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
      const draftJson = happyCosmosDraft(draft);
      await send(
        NewPublishedDraft.serialize({
          ...draftJson,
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
      const draftJson = happyCosmosDraft(draft);
      await send(
        NewPublishedDraft.serialize({
          ...draftJson,
          userId: req.user.id,
          companyId: req.user.companyId,
        }),
      );

      res.json(draft);
    }),
  );

export default router;
