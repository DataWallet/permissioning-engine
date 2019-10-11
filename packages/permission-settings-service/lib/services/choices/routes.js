import {Router} from 'express';
import debugFactory from 'debug';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {newOptOutFromUseCases} from '@datawallet/bus-stop/lib/messages/usecase';

import fetch from '../reading-service-fetch';

const debug = debugFactory('server:choices');

const router = Router();

// const STATUSES = {
//   OPT_IN: 'resumed',
//   OPT_OUT: 'paused',
// };

router.use(passport.authenticate('jwt', {session: false}));

router.get(
  '/:user/choices',
  wrapRoute(async (req, res) => {
    const {companyId} = req.user;
    let choices = [];
    try {
      const response = await fetch(
        `permissions/users/${req.params.user}/choices`,
        {companyId},
      );
      if (response.choices) {
        // eslint-disable-next-line prefer-destructuring
        choices = response.choices;
      }
    } catch (e) {
      debug(e);
    }
    res.json(choices);
  }),
);

router.post(
  '/:user/opt-out-from-use-cases',
  passport.authenticate('jwt', {session: false}),
  wrapRoute(async (req, res) => {
    const {user} = req.params;
    const body = newOptOutFromUseCases(user, req.body);
    await send(TOPICS.OPT_OUT_FROM_USECASES, body);

    // TODO: Implement the tracking of the activity in the activityService

    // const {wallet} = req.user;
    // const actions = req.body.map(useCaseId =>
    //   optOutFromUseCase({
    //     user,
    //     useCaseId,
    //     sender: wallet.cosmosAddress,
    //   }),
    // );
    // const hash = await sendSignedMessage(actions, wallet);
    // await Promise.all(
    //   req.body.map(async useCaseId => {
    //     const {useCase} = await cosmosFetch(
    //       `permissions/use-cases/${useCaseId}`,
    //     );
    //     await trackActivity(user, {
    //       useCase: useCase.name,
    //       useCaseId,
    //       txHash: hash,
    //       status: STATUSES.OPT_OUT,
    //       sender: wallet.cosmosAddress,
    //     });
    //   }),
    // );

    res.status(201).send();
  }),
);

// router.post(
//   '/:user/opt-in-to-use-cases',
//   passport.authenticate('jwt', {session: false}),
//   wrapRoute(async (req, res) => {
//     const {user} = req.params;
//     const {wallet} = req.user;
//     const actions = req.body.map(useCaseId =>
//       optInToUseCase({
//         user,
//         useCaseId,
//         sender: wallet.cosmosAddress,
//       }),
//     );
//     const hash = await sendSignedMessage(actions, wallet);
//     await Promise.all(
//       req.body.map(async useCaseId => {
//         const {useCase} = await si(
//           `permissions/use-cases/${useCaseId}`,
//         );
//         await trackActivity(user, {
//           useCase: useCase.name,
//           useCaseId,
//           txHash: hash,
//           status: STATUSES.OPT_IN,
//           sender: wallet.cosmosAddress,
//         });
//       }),
//     );
//     res.status(201).send();
//   }),
// );

export default router;
