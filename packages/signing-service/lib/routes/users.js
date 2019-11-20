import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetchFactory from '../services/cosmos/cosmos-fetch';
import {getUserChoices, getDataPointGroupRequests} from '../methods/users';
import {getOne as getCluster} from '../models/cluster';

const router = Router();

router.get(
  '/:userId/data-point-group-requests',
  wrapRoute(async (req, res) => {
    const {userId} = req.params;
    const {companyId} = req.query;
    const {cosmosRestUrl} = await getCluster(companyId);
    const response = await getDataPointGroupRequests(
      cosmosFetchFactory({cosmosRestUrl, companyId}),
      userId,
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
      const choices = await getUserChoices(
        cosmosFetchFactory({cosmosRestUrl, companyId}),
        userId,
      );
      res.json(choices || []);
    } catch (e) {
      res.json([]);
    }
  }),
);

export default router;
