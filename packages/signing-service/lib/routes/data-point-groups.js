import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetchFactory from '../services/cosmos/cosmos-fetch';
import {getDataPointGroups} from '../methods/data-point-groups';
import {getOne as getCluster} from '../models/cluster';

const router = Router();

router.get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId} = req.query;
    const {cosmosRestUrl} = await getCluster(companyId);
    const response = await getDataPointGroups(
      cosmosFetchFactory({cosmosRestUrl, companyId}),
    );
    res.json(response);
  }),
);

export default router;
