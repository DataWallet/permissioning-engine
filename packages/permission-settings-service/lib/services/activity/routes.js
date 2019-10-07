import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {COSMOS_REST_URL} from '@datawallet/constants/urls';

import {getItems as getActivity} from './storage';

import {getCategory} from '../use-case-categories/storage';

const router = Router();

router.get(
  '/:user/activity',
  wrapRoute(async (req, res) => {
    const activityList = await getActivity(req.params.user);
    const activityListWithTxDetails = await Promise.all(
      activityList.map(activity =>
        fetch(`${COSMOS_REST_URL}/txs/${activity.txHash}`)
          .then(r => r.json())
          .then(
            txData =>
              txData.tx && {
                ...activity,
                txDetails: {
                  blockNumber: txData.height,
                  msg: txData.tx.value.msg[0].type,
                  params: txData.tx.value.msg[0].value,
                },
              },
          ),
      ),
    );
    return res.json(activityListWithTxDetails.filter(Boolean));
  }),
);

router.get(
  '/:user/activity/category/:categoryId',
  wrapRoute(async (req, res) => {
    const activityList = await getActivity(req.params.user);
    const category = await getCategory(req.params.categoryId);
    const categoryActivityList = activityList
      .filter(
        activity =>
          'useCaseId' in activity &&
          category.useCaseIds.includes(activity.useCaseId),
      )
      .sort((a, b) => b.date - a.date);

    const set = new Set();
    const mostRecentCategoryActivities = categoryActivityList.filter(
      ({useCaseId}) => {
        if (set.has(useCaseId)) {
          return false;
        }
        set.add(useCaseId);
        return true;
      },
    );

    const blockCategoryActivity = await Promise.all(
      mostRecentCategoryActivities.map(async activity => {
        return fetch(`${COSMOS_REST_URL}/txs/${activity.txHash}`)
          .then(cosmosRes => cosmosRes.json())
          .then(response => {
            if (response.error) {
              return {};
            }
            const {height} = response;
            const msg = response.tx.value.msg[0].type;
            return {
              ...activity,
              blockNumber: height,
              msg,
            };
          });
      }),
    );
    res.json(blockCategoryActivity);
  }),
);

export default router;
