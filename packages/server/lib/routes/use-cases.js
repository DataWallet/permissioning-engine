import {Router} from 'express';
import fetch from 'isomorphic-fetch';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {
  addUseCases,
  addDataPointGroupsToUseCases,
} from '../services/cosmos/msgs';

import * as config from '../config';

const router = Router();

router.get('/', async (req, res) => {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/use-cases`,
  ).then(cosmosRes => cosmosRes.json());
  res.json(response.result);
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
  fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${req.params.useCaseId}`,
  ).then(x =>
    x
      .json()
      .then(j => j.result)
      .then(json => res.json(json)),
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
  fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${req.params.useCaseId}/opted-out-users`,
  )
    .then(cosmosRes => cosmosRes.json())
    .then(cosmosResJson => cosmosResJson.result)
    .then(json => res.json(json));
});

export default router;
