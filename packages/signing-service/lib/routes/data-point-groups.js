import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetch from '../services/cosmos/cosmos-fetch';
import {getOne as getCluster} from '../models/cluster';

const router = Router();

router.get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId} = req.query;
    const {cosmosRestUrl} = await getCluster(companyId);
    const response = await cosmosFetch(
      cosmosRestUrl,
      `permissions/data-point-groups`,
    );
    res.json(response);
  }),
);

export default router;
