import {v4} from 'uuid';
import fetch from 'isomorphic-fetch';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';
import {createRequest} from './request-storage';
import {addItem as trackActivity} from './user-activity-storage';
import * as config from '../config';
import {addDataPointGroupRequestToUser} from './cosmos/msgs';

export default async function initiateRequest({
  userId,
  dataPointGroupId,
  action,
  sender = adminData.cosmosAddress,
}) {
  const dataPointGroupRequestId = v4();

  const cosmosAction = addDataPointGroupRequestToUser({
    dataPointGroupRequestId,
    user: userId,
    action,
    sender,
    dataPointGroupId,
  });

  const hash = await sendSignedMessage(cosmosAction);
  const dataPointGroup = await fetch(
    `${config.cosmosRestUrl}/permissions/data-point-groups/${dataPointGroupId}`,
  ).then(x => x.json());

  // todo: handle failure of any of these
  await trackActivity(userId, {
    dataPointGroupRequestId,
    dataPointGroup: dataPointGroup.name,
    dataPointGroupId,
    txHash: hash,
    status: action,
    sender: adminData.cosmosAddress,
  });
  await createRequest(userId, action, {
    dataPointGroupId,
    requestId: dataPointGroupRequestId,
  });
  fetch(`${config.url.dummyCompany}/requests/${action}`, {
    headers: {
      'content-type': 'application/json',
    },
    method: 'post',
    body: JSON.stringify({
      requestId: dataPointGroupRequestId,
      dataPointGroupId,
      user: userId,
    }),
  });
}
