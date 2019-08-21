import {v4} from 'uuid';
import fetch from 'isomorphic-fetch';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';
import {createRequest} from './request-storage';
import {addItem as trackActivity} from './user-activity-storage';
import * as config from '../config';
import {addDataPointGroupRequestToUser} from './cosmos/msgs';

export default async function initiateRequest({
  userId,
  dataPointGroupIds,
  action,
  sender = adminData.cosmosAddress,
}) {
  const dataPointGroupRequestId = v4();

  const cosmosAction = addDataPointGroupRequestToUser({
    action,
    dataPointGroupIds,
    dataPointGroupRequestId,
    sender,
    user: userId,
  });

  const hash = await sendSignedMessage(cosmosAction);

  console.log({hash});

  const dataPointGroups = await Promise.all(
    dataPointGroupIds.map(dataPointGroupId =>
      fetch(
        `${config.cosmosRestUrl}/permissions/data-point-groups/${dataPointGroupId}`,
      )
        .then(r => r.json())
        .then(dataPointGroup => ({
          ...dataPointGroupId,
          name: dataPointGroup.name,
        })),
    ),
  );

  console.log({dataPointGroups});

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
}
