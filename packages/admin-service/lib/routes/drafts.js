import passport from 'passport';
import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {NewPublishedDraft} from '@datawallet/bus-stop/lib/messages/draft';
import {getAll, create, restore} from '../models/draft';

const router = Router();
router
  .get(
    '/:companyId',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await getAll({companyId: req.params.companyId}));
    }),
  )
  .post(
    '/',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const draft = await create(req.body);
      draft.draftJson.categories = draft.draftJson.categories.map(c => ({
        ...c,
        name: c.title,
      }));
      draft.draftJson.dataPointGroups = draft.draftJson.dataPointGroups.map(
        d => ({
          ...d,
          name: d.title,
        }),
      );
      await send(
        NewPublishedDraft.serialize({
          ...draft.draftJson,
          userId: req.user.id,
          companyId: req.user.companyId,
        }),
      );
      res.json(draft);
    }),
  )
  .post(
    '/restore',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await restore({...req.body, companyId: req.user.companyId}));
    }),
  );

export default router;
