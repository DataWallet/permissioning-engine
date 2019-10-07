import {Router} from 'express';
import debugFactory from 'debug';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetch from '../../helpers/cosmos-fetch';
import {sendSignedMessage} from '../cosmos';
import {addItem as trackActivity} from '../activity/storage';
import {optInToUseCase, optOutFromUseCase} from './messages';
import requireWallet from './require-wallet';

const debug = debugFactory('server:choices');

const router = Router();

const STATUSES = {
  OPT_IN: 'resumed',
  OPT_OUT: 'paused',
};

router.get(
  '/:user/choices',
  wrapRoute(async (req, res) => {
    let choices = [];
    try {
      const response = await cosmosFetch(
        `permissions/users/${req.params.user}/choices`,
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
  requireWallet,
  wrapRoute(async (req, res) => {
    const {user} = req.params;
    const {wallet} = req.user;
    const actions = req.body.map(useCaseId =>
      optOutFromUseCase({
        user,
        useCaseId,
        sender: wallet.cosmosAddress,
      }),
    );
    const hash = await sendSignedMessage(actions, wallet);
    await Promise.all(
      req.body.map(async useCaseId => {
        const {useCase} = await cosmosFetch(
          `permissions/use-cases/${useCaseId}`,
        );
        await trackActivity(user, {
          useCase: useCase.name,
          useCaseId,
          txHash: hash,
          status: STATUSES.OPT_OUT,
          sender: wallet.cosmosAddress,
        });
      }),
    );
    res.status(201).send();
  }),
);

router.post(
  '/:user/opt-in-to-use-cases',
  passport.authenticate('jwt', {session: false}),
  requireWallet,
  wrapRoute(async (req, res) => {
    const {user} = req.params;
    const {wallet} = req.user;
    const actions = req.body.map(useCaseId =>
      optInToUseCase({
        user,
        useCaseId,
        sender: wallet.cosmosAddress,
      }),
    );
    const hash = await sendSignedMessage(actions, wallet);
    await Promise.all(
      req.body.map(async useCaseId => {
        const {useCase} = await cosmosFetch(
          `permissions/use-cases/${useCaseId}`,
        );
        await trackActivity(user, {
          useCase: useCase.name,
          useCaseId,
          txHash: hash,
          status: STATUSES.OPT_IN,
          sender: wallet.cosmosAddress,
        });
      }),
    );
    res.status(201).send();
  }),
);

export default router;
