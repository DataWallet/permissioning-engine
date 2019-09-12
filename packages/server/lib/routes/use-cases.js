import {Router} from 'express';
import fetch from 'isomorphic-fetch';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {addUseCase, addDataPointGroupToUseCase} from '../services/cosmos/msgs';

import * as config from '../config';

const router = Router();

router.get('/', (_, res) =>
  fetch(`${config.cosmosRestUrl}/permissions/use-cases`).then(x =>
    x.json().then(json => res.json(json)),
  ),
);

router.post('/', async (req, res) => {
  const actions = req.body.map(
    ({name, shortDescription, longDescription, required, warning}) =>
      addUseCase({
        name,
        shortDescription,
        longDescription,
        required,
        warning,
        sender: adminData.cosmosAddress,
      }),
  );

  await sendSignedMessage(actions);
  res.status(201).send();
});

router.get('/:useCaseId', (req, res) =>
  fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${req.params.useCaseId}`,
  ).then(x => x.json().then(json => res.json(json))),
);

router.post('/add-data-point-groups-to-use-cases', async (req, res) => {
  const msgs = req.body.map(({useCaseId, dataPointGroupId}) =>
    addDataPointGroupToUseCase({
      dataPointGroupId,
      useCaseId,
      sender: adminData.cosmosAddress,
    }),
  );
  await sendSignedMessage(msgs);
  res.status(201).send();
});

router.get('/:useCaseId/opted-out-users', (req, res) => {
  fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${req.params.useCaseId}/opted-out-users`,
  )
    .then(cosmosRes => cosmosRes.json())
    .then(json => res.json(json));
});

export default router;
