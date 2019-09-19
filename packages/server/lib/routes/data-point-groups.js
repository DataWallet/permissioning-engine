import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetch from '../helpers/cosmos';

import sendSignedMessage, {adminData} from '../services/cosmos/send-signed-msg';
import {addDataPointGroups as actAddDataPointGroups} from '../services/cosmos/msgs';

const router = Router();

export async function getDataPointGroups() {
  const response = await cosmosFetch(`permissions/data-point-groups`);
  return response;
}

router.get(
  '/',
  wrapRoute(async (req, res) => {
    const response = await getDataPointGroups();
    res.json(response);
  }),
);

export async function addDataPointGroups(dataPointGroups) {
  await sendSignedMessage(
    actAddDataPointGroups({
      dataPointGroups: dataPointGroups.map(dpg => ({
        name: dpg.name,
        description: dpg.description,
      })),
      sender: adminData.cosmosAddress,
    }),
  );
}

router.post(
  '/',
  wrapRoute(async (req, res) => {
    await addDataPointGroups(req.body);
    res.status(201).send();
  }),
);

export default router;
