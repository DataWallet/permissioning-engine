import {Router} from 'express';
import omit from 'lodash/omit';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetch from '../helpers/cosmos';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {
  addUseCases as actAddUseCases,
  addDataPointGroupsToUseCases as actAddDataPointGroupsToUseCases,
} from '../services/cosmos/msgs';

const router = Router();

export async function getUseCases() {
  const response = await cosmosFetch(`permissions/use-cases`);
  return response;
}

router.get(
  '/',
  wrapRoute(async (req, res) => {
    const response = await getUseCases();
    res.json(response);
  }),
);

export async function addUseCases(useCases) {
  const message = actAddUseCases({
    useCases: useCases.map(uc => omit(uc, ['id', 'dataPointsIds'])),
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(message);
}

router.post(
  '/',
  wrapRoute(async (req, res) => {
    await addUseCases(req.body);
    res.status(201).send();
  }),
);

router.get('/:useCaseId', (req, res) =>
  cosmosFetch(`permissions/use-cases/${req.params.useCaseId}`).then(x =>
    x.then(json => res.json(json)),
  ),
);

export async function addDataPointGroupsToUseCases(requests) {
  await sendSignedMessage(
    actAddDataPointGroupsToUseCases({
      requests,
      sender: adminData.cosmosAddress,
    }),
  );
}

router.post(
  '/add-data-point-groups-to-use-cases',
  wrapRoute(async (req, res) => {
    await addDataPointGroupsToUseCases(req.body);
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
