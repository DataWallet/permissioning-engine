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

export default router;

// router.post(
//   '/:user/data-point-group-requests',
//   wrapRoute(async (req, res) => {
//     const {user} = req.params;
//     const {dataPointGroupIds, action} = req.body;
//     await initiateRequest({userId: user, dataPointGroupIds, action});
//     res.status(201).send();
//   }),
// );

// router.get(
//   '/:user/choices',
//   wrapRoute(async (req, res) => {
//     let choices = [];
//     try {
//       const response = await cosmosFetch(
//         `permissions/users/${req.params.user}/choices`,
//       );
//       if (response.choices) {
//         choices = response.choices;
//       }
//     } catch (e) {
//       debug(e);
//     }
//     res.json(choices);
//   }),
// );

// router.get(
//   '/:user/activity',
//   wrapRoute(async (req, res) => {
//     const activityList = await getActivity(req.params.user);
//     const activityListWithTxDetails = await Promise.all(
//       activityList.map(activity =>
//         fetch(`${config.cosmosRestUrl}/txs/${activity.txHash}`)
//           .then(r => r.json())
//           .then(
//             txData =>
//               txData.tx && {
//                 ...activity,
//                 txDetails: {
//                   blockNumber: txData.height,
//                   msg: txData.tx.value.msg[0].type,
//                   params: txData.tx.value.msg[0].value,
//                 },
//               },
//           ),
//       ),
//     );
//     return res.json(activityListWithTxDetails.filter(Boolean));
//   }),
// );

// router.get(
//   '/:user/activity/category/:categoryId',
//   wrapRoute(async (req, res) => {
//     const activityList = await getActivity(req.params.user);
//     const category = await getCategory(req.params.categoryId);
//     const categoryActivityList = activityList
//       .filter(
//         activity =>
//           'useCaseId' in activity &&
//           category.useCaseIds.includes(activity.useCaseId),
//       )
//       .sort((a, b) => b.date - a.date);

//     const set = new Set();
//     const mostRecentCategoryActivities = categoryActivityList.filter(
//       ({useCaseId}) => {
//         if (set.has(useCaseId)) {
//           return false;
//         }
//         set.add(useCaseId);
//         return true;
//       },
//     );

//     const blockCategoryActivity = await Promise.all(
//       mostRecentCategoryActivities.map(async activity => {
//         return fetch(`${config.cosmosRestUrl}/txs/${activity.txHash}`)
//           .then(cosmosRes => cosmosRes.json())
//           .then(response => {
//             if (response.error) {
//               return {};
//             }
//             const {height} = response;
//             const msg = response.tx.value.msg[0].type;
//             return {
//               ...activity,
//               blockNumber: height,
//               msg,
//             };
//           });
//       }),
//     );
//     res.json(blockCategoryActivity);
//   }),
// );

// router.post(
//   '/:user/opt-out-from-use-cases',
//   passport.authenticate('jwt', {session: false}),
//   requireWallet,
//   wrapRoute(async (req, res) => {
//     const {user} = req.params;
//     const {wallet} = req.user;
//     const actions = req.body.map(useCaseId =>
//       optOutFromUseCase({
//         user,
//         useCaseId,
//         sender: wallet.cosmosAddress,
//       }),
//     );
//     const hash = await sendSignedMessage(actions, wallet);
//     await Promise.all(
//       req.body.map(async useCaseId => {
//         const {useCase} = await cosmosFetch(
//           `permissions/use-cases/${useCaseId}`,
//         );
//         await trackActivity(user, {
//           useCase: useCase.name,
//           useCaseId,
//           txHash: hash,
//           status: STATUSES.OPT_OUT,
//           sender: wallet.cosmosAddress,
//         });
//       }),
//     );
//     res.status(201).send();
//   }),
// );

// router.post(
//   '/:user/opt-in-to-use-cases',
//   passport.authenticate('jwt', {session: false}),
//   requireWallet,
//   wrapRoute(async (req, res) => {
//     const {user} = req.params;
//     const {wallet} = req.user;
//     const actions = req.body.map(useCaseId =>
//       optInToUseCase({
//         user,
//         useCaseId,
//         sender: wallet.cosmosAddress,
//       }),
//     );
//     const hash = await sendSignedMessage(actions, wallet);
//     await Promise.all(
//       req.body.map(async useCaseId => {
//         const {useCase} = await cosmosFetch(
//           `permissions/use-cases/${useCaseId}`,
//         );
//         await trackActivity(user, {
//           useCase: useCase.name,
//           useCaseId,
//           txHash: hash,
//           status: STATUSES.OPT_IN,
//           sender: wallet.cosmosAddress,
//         });
//       }),
//     );
//     res.status(201).send();
//   }),
// );
