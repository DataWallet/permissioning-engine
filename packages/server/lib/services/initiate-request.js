import {v4} from 'uuid';
import fetch from 'isomorphic-fetch';
import {getNewWallet} from '@lunie/cosmos-keys';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';
import {createRequest} from './request-storage';
import {addItem as trackActivity} from './user-activity-storage';
import * as config from '../config';
import {addDataPointGroupRequestToUser} from './cosmos/msgs';

// import {openTicket} from './providers/trello';
// import {openTask} from './providers/salesforce';
import {setUserIdentity} from './rbac';

export default async function initiateRequest({
  userId,
  dataPointGroupIds,
  action,
  sender = adminData.cosmosAddress,
  // lookupData = {},
}) {
  const dataPointGroupRequestId = v4();
  const cosmosAction = addDataPointGroupRequestToUser({
    action,
    dataPointGroupIds,
    dataPointGroupRequestId,
    sender,
    user: userId,
  });
  let hash;
  try {
    hash = await sendSignedMessage(cosmosAction);
  } catch (e) {
    // Most likely there is no identity associating this username to a cosmos address
    const wallet = await getNewWallet();
    await setUserIdentity(userId, wallet.cosmosAddress, false);
    hash = await sendSignedMessage(cosmosAction);
  }

  let dataPointGroups;
  if (dataPointGroupIds.length === 1 && dataPointGroupIds[0] === '*') {
    dataPointGroups = [];
  } else {
    dataPointGroups = await Promise.all(
      dataPointGroupIds.map(dataPointGroupId =>
        fetch(
          `${config.cosmosRestUrl}/permissions/data-point-groups/${dataPointGroupId}`,
        )
          .then(r => r.json())
          .then(dataPointGroup => ({
            id: dataPointGroupId,
            name: dataPointGroup.name,
          })),
      ),
    );
  }
  // TODO: Handle failure of any of these
  await trackActivity(userId, {
    dataPointGroupRequestId,
    dataPointGroups,
    txHash: hash,
    status: action,
    sender: adminData.cosmosAddress,
  });

  await createRequest(userId, action, {
    dataPointGroupIds,
    requestId: dataPointGroupRequestId,
  });

  await fetch(`${config.url.dummyCompany}/requests/${action}`, {
    headers: {
      'content-type': 'application/json',
    },
    method: 'post',
    body: JSON.stringify({
      requestId: dataPointGroupRequestId,
      dataPointGroupIds,
      user: userId,
    }),
  });

  // todo: only ping trello if the company account has trello setup
  // await openTicket({
  //   action,
  //   userId,
  //   requestId: dataPointGroupRequestId,
  //   dataPoints: dataPointGroups,
  //   lookupData,
  // });

  // todo: only ping salesforce if the company account has salesforce setup
  // await openTask({
  //   action,
  //   userId,
  //   requestId: dataPointGroupRequestId,
  //   dataPoints: dataPointGroups,
  //   lookupData,
  // });
}
