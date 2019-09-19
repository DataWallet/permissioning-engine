import {Router} from 'express';
import omit from 'lodash/omit';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetch from '../helpers/cosmos';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {
  addUseCases,
  addDataPointGroupsToUseCases,
} from '../services/cosmos/msgs';

const router = Router();

router.get(
  '/',
  wrapRoute(async (req, res) => {
    const response = await cosmosFetch(`permissions/use-cases`);
    res.json(response);
  }),
);

router.post(
  '/',
  wrapRoute(async (req, res) => {
    const message = addUseCases({
      useCases: req.body.map(uc => omit(uc, ['id', 'dataPointsIds'])),
      sender: adminData.cosmosAddress,
    });

    await sendSignedMessage(message);
    res.status(201).send();
  }),
);

router.get('/:useCaseId', (req, res) =>
  cosmosFetch(`permissions/use-cases/${req.params.useCaseId}`).then(x =>
    x.then(json => res.json(json)),
  ),
);

router.post(
  '/add-data-point-groups-to-use-cases',
  wrapRoute(async (req, res) => {
    await sendSignedMessage(
      addDataPointGroupsToUseCases({
        requests: req.body,
        sender: adminData.cosmosAddress,
      }),
    );
    res.status(201).send();
  }),
);

router.get(
  '/:useCaseId/opted-out-users',
  wrapRoute(async (req, res) => {
    const users = await cosmosFetch(
      `permissions/use-cases/${req.params.useCaseId}/opted-out-users`,
    );
    res.json(users);
  }),
);

router.get(
  '/:useCaseId/opted-in-users',
  wrapRoute(async (req, res) => {
    const users = await cosmosFetch(
      `permissions/use-cases/${req.params.useCaseId}/opted-in-users`,
    );
    res.json(users);
  }),
);

export default router;
