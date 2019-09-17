import {Router} from 'express';
import cosmosFetch from '../helpers/cosmos';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {
  addUseCases,
  addDataPointGroupsToUseCases,
} from '../services/cosmos/msgs';
import wrapRoute from '../helpers/wrap-route';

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
      useCases: req.body.map(uc => ({
        name: uc.name,
        shortDescription: uc.shortDescription,
        longDescription: uc.longDescription,
        icon: uc.icon,
        required: uc.required,
        warning: uc.warning,
      })),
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
