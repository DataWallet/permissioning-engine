import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetchFactory from '../services/cosmos/cosmos-fetch';
import {getUseCase, getUseCases} from '../methods/use-cases';
import {getOne as getCluster} from '../models/cluster';

const router = Router();

router.get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId} = req.query;
    const {cosmosRestUrl} = await getCluster(companyId);
    const response = await getUseCases(
      cosmosFetchFactory({cosmosRestUrl, companyId}),
    );
    res.json(response);
  }),
);

router.get(
  '/:useCaseId',
  wrapRoute(async (req, res) => {
    const {companyId} = req.query;
    const {cosmosRestUrl} = await getCluster(companyId);
    const {useCaseId} = req.params;
    const response = await getUseCase(
      cosmosFetchFactory({cosmosRestUrl, companyId}),
      useCaseId,
    );
    res.json(response);
  }),
);

export default router;
