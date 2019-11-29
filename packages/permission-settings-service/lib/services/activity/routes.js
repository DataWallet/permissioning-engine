import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
// import {COSMOS_REST_URL} from '@datawallet/constants/urls';

import {getActivity} from './models/activity';

const router = Router();

router.get(
  '/:user/activity',
  wrapRoute(async (req, res) => {
    const activity = await getActivity(req.params.user);
    const result = activity.map(a => ({
      ...a.payload,

      date: a.date,
      action: a.payload.type,
      dataPointGroups: a.payload.dataPointGroupIds,
      sender: a.txDetails.params.sender,
      txHash: a.txDetails.hash,
      txDetails: a.txDetails,
    }));

    return res.json(result);
  }),
);

router.get(
  '/:user/activity/category/:categoryId',
  wrapRoute(async (req, res) => {
    // const activityList = await getActivity(req.params.user);
    // const category = await getCategory(req.params.categoryId);
    // const categoryActivityList = activityList
    //   .filter(
    //     ({payload}) =>
    //       payload &&
    //       payload.useCaseId &&
    //       category.useCaseIds.includes(payload.useCaseId),
    //   )
    //   .sort((a, b) => b.date - a.date);

    // const set = new Set();
    // const mostRecentCategoryActivities = categoryActivityList.filter(
    //   ({payload: {useCaseId}}) => {
    //     if (set.has(useCaseId)) {
    //       return false;
    //     }
    //     set.add(useCaseId);
    //     return true;
    //   },
    // );

    // const blockCategoryActivity = await Promise.all(
    //   mostRecentCategoryActivities.map(async activity => {
    //     return fetch(`${COSMOS_REST_URL}/txs/${activity.txDetails.hash}`)
    //       .then(cosmosRes => cosmosRes.json())
    //       .then(response => {
    //         if (response.error) {
    //           return {};
    //         }
    //         const {height} = response;
    //         const msg = response.tx.value.msg[0].type;
    //         return {
    //           ...activity,
    //           blockNumber: height,
    //           msg,
    //         };
    //       });
    //   }),
    // );

    res.json([]);
  }),
);

export default router;
