import {Router} from 'express';
import fetch from 'isomorphic-fetch';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {addDataPointGroups} from '../services/cosmos/msgs';

import * as config from '../config';

const router = Router();

router.get('/', async (req, res) => {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/data-point-groups`,
  ).then(cosmosRes => cosmosRes.json());
  res.json(response.result);
});

router.post('/', async (req, res) => {
  await sendSignedMessage(
    addDataPointGroups({
      dataPointGroups: req.body.map(dpg => ({
        name: dpg.name,
        description: dpg.description,
      })),
      sender: adminData.cosmosAddress,
    }),
  );
  res.status(201).send();
});

export default router;
