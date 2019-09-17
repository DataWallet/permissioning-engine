import {Router} from 'express';
import cosmosFetch from '../helpers/cosmos';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {
  addUseCases,
  addDataPointGroupsToUseCases,
} from '../services/cosmos/msgs';

const router = Router();

router.get('/', async (req, res) => {
  const response = await cosmosFetch(`permissions/use-cases`);
  res.json(response);
});

router.post('/', async (req, res) => {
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
});

router.get('/:useCaseId', (req, res) =>
  cosmosFetch(`permissions/use-cases/${req.params.useCaseId}`).then(x =>
    x.then(json => res.json(json)),
  ),
);

router.post('/add-data-point-groups-to-use-cases', async (req, res) => {
  await sendSignedMessage(
    addDataPointGroupsToUseCases({
      requests: req.body,
      sender: adminData.cosmosAddress,
    }),
  );
  res.status(201).send();
});

router.get('/:useCaseId/opted-out-users', (req, res) => {
  cosmosFetch(
    `permissions/use-cases/${req.params.useCaseId}/opted-out-users`,
  ).then(json => res.json(json));
});

router.get('/:useCaseId/opted-in-users', (req, res) => {
  cosmosFetch(
    `permissions/use-cases/${req.params.useCaseId}/opted-in-users`,
  ).then(json => res.json(json));
});

export default router;
