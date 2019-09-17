import {Router} from 'express';
import cosmosFetch from '../helpers/cosmos';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {addDataPointGroups} from '../services/cosmos/msgs';
import wrapRoute from '../helpers/wrap-route';

const router = Router();

router.get(
  '/',
  wrapRoute(async (req, res) => {
    const response = await cosmosFetch(`permissions/data-point-groups`);
    res.json(response);
  }),
);

router.post(
  '/',
  wrapRoute(async (req, res) => {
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
  }),
);

export default router;
