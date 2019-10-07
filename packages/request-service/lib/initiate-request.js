import {v4} from 'uuid';
import fetch from 'isomorphic-fetch';
import {getNewWallet} from '@lunie/cosmos-keys';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';
import * as config from './config';
import {addDataPointGroupRequestToUser} from './cosmos/msgs';

import {createRequest} from './models/request';
import {setUserIdentity} from './rbac';

export default async function initiateRequest({
  userId,
  dataPointGroupIds,
  action,
  sender = adminData.cosmosAddress,
  lookupData = {}, // eslint-disable-line no-unused-vars
}) {
  const dataPointGroupRequestId = v4();
  const cosmosAction = addDataPointGroupRequestToUser({
    action,
    dataPointGroupIds,
    dataPointGroupRequestId,
    sender,
    user: userId,
  });
  let hash; // eslint-disable-line
  try {
    hash = await sendSignedMessage(cosmosAction);
  } catch (e) {
    // Most likely there is no identity associating this username to a cosmos address
    const wallet = await getNewWallet();
    await setUserIdentity(userId, wallet.cosmosAddress, false);
    hash = await sendSignedMessage(cosmosAction);
  }

  let dataPointGroups; // eslint-disable-line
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

  // TODO: put this on bus
  // await trackActivity(userId, {
  //   dataPointGroupRequestId,
  //   dataPointGroups,
  //   txHash: hash,
  //   status: action,
  //   sender: adminData.cosmosAddress,
  // });
  await createRequest(userId, action, {
    dataPointGroupIds,
    requestId: dataPointGroupRequestId,
  });
  fetch(`${config.url.dummyCompany}/requests/${action}`, {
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

  // todo: put a message on the bus
  // await openTicket({
  //   action,
  //   userId,
  //   requestId: dataPointGroupRequestId,
  //   dataPoints: dataPointGroups,
  //   lookupData,
  // });
}
