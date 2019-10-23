import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetch from '../services/cosmos/cosmos-fetch';
import {getOne as getCluster} from '../models/cluster';

const router = Router();

router.get(
  '/:userId/data-point-group-requests',
  wrapRoute(async (req, res) => {
    const {userId} = req.params;
    const {companyId} = req.query;
    const {cosmosRestUrl} = await getCluster(companyId);
    const response = await cosmosFetch(
      cosmosRestUrl,
      `permissions/users/${userId}/data-point-group-requests`,
    );
    res.json(response);
  }),
);

router.get(
  '/:userId/choices',
  wrapRoute(async (req, res) => {
    const {userId} = req.params;
    const {companyId} = req.query;
    const {cosmosRestUrl} = await getCluster(companyId);

    try {
      const response = await cosmosFetch(
        cosmosRestUrl,
        `permissions/users/${userId}/choices`,
      );
      res.json(response.choices);
    } catch (e) {
      debug(e);
      res.json([]);
    }
  }),
);

export default router;
