import {Router} from 'express';
import fetch from 'isomorphic-fetch';

import * as config from '../config';

const router = Router();

router.get('/', (_, res) =>
  fetch(`${config.cosmosRestUrl}/permissions/use-cases`).then(x =>
    x.json().then(json => res.json(json)),
  ),
);

router.get('/:useCaseId', (req, res) =>
  fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${req.params.useCaseId}`,
  ).then(x => x.json().then(json => res.json(json))),
);

router.get('/:useCaseId/opted-out-users', (req, res) => {
  fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${req.params.useCaseId}/opted-out-users`,
  )
    .then(cosmosRes => cosmosRes.json())
    .then(json => res.json(json));
});

export default router;
