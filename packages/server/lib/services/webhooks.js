import {STATUSES} from '@datawallet/constants/cosmos';
import debug from 'debug';

import sendEmail from '../helpers/email';
import {dataEmail, noDataEmail} from '../helpers/templates';
import {updateRequest} from './request-storage';
import {updateUserDataPointRequestGroup} from './cosmos/msgs';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';
import {getUser} from '../helpers/user';
import {url} from '../config';

const log = debug('server:services:webhooks');

export async function handleLookup(req) {
  const {requestId, user: userId, link} = req.body;
  log(`handling data lookup complete webhook for ${userId}`);

  const status = link ? STATUSES.DATA_FOUND : STATUSES.NO_DATA_FOUND;
  await updateRequest(userId, requestId, {
    status,
    link,
  });

  await sendSignedMessage(
    updateUserDataPointRequestGroup({
      status,
      sender: adminData.cosmosAddress,
      user: userId,
      dataPointGroupRequestId: requestId,
    }),
  );

  const user = await getUser(userId);
  const hasData = status === STATUSES.DATA_FOUND;

  await sendEmail({
    to: user.emails[0].id,
    subject: 'Your data lookup',
    body: hasData
      ? dataEmail(
          `${url.frontend}/requests/${requestId}?userId=${user.id}`,
          user.date,
        )
      : noDataEmail(user.date),
  });
}

export async function handleDownload(req) {
  const {user, requestId, link} = req.body;
  log(`handling data download complete webhook for ${user}`);
  await updateRequest(user, requestId, {
    status: STATUSES.DOWNLOAD_READY,
    link,
  });

  return sendSignedMessage(
    updateUserDataPointRequestGroup({
      status: STATUSES.DOWNLOAD_READY,
      sender: adminData.cosmosAddress,
      user,
      dataPointGroupRequestId: requestId,
    }),
  );

  // send email download ready
}

export async function handleDeletion(req) {
  const {user, requestId} = req.body;
  log(`handling data deletion complete webhook for ${user}`);
  await updateRequest(user, requestId, {
    status: STATUSES.DELETED,
  });
  return sendSignedMessage(
    updateUserDataPointRequestGroup({
      status: STATUSES.DELETED,
      sender: adminData.cosmosAddress,
      user,
      dataPointGroupRequestId: requestId,
    }),
  );

  // send email data deleted
}
