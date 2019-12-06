import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {getRequests} from '../requests/models/request';
import {getChoicesByUserId} from '../choices/models/choice';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));

router.get(
  '/:user/activity',
  wrapRoute(async (req, res) => {
    const [requests, choices] = await Promise.all([
      getRequests({userId: req.params.user}),
      getChoicesByUserId({userId: req.params.user}),
    ]);

    return res.json(
      []
        .concat(
          requests.map(x => ({
            ...x,
            date: x.requestedTs,
          })),
          choices.map(x => ({
            ...x,
            date: x.createdAt,
            status: x.isOptedIn ? 'resumed' : 'paused',
          })),
        )
        .sort((a, b) => {
          return a.date - b.date;
        }),
    );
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
