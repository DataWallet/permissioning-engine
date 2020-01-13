// import jsonwebtoken from 'jsonwebtoken';

import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {
  // FRONT_END_URL as permissionSettingsFrontendURL,
  NO_ACCOUNT_FRONT_END_URL as noAccountFrontendURL,
} from '@datawallet/constants/urls';
import {STATUSES} from '@datawallet/constants/cosmos';
// import {gmFakePrivateKey} from '@datawallet/common/utils/keys';

import {
  getUser as getRequest,
  updateUserColumn,
  CONFIRMED,
} from '../models/user';
import sendEmail from '../helpers/email';
import {
  // dataEmail,
  // noDataEmail,
  // errorEmail,
  pendingEmail,
  continueFormEmail,
} from '../helpers/templates';

/**
 *
 * @param {import('../models/user').User} request
 */
export async function sendRelevantEmail(request) {
  const {emails, requestStatus, status} = request;
  const email = emails[0].id;

  let body;
  if (status !== CONFIRMED) {
    const link = `${noAccountFrontendURL}/confirm-identity/${request.id}?cid=${request.companyId}`;
    body = await continueFormEmail({
      user: request,
      link,
      date: request.date,
      companyId: request.companyId,
    });
  } else if (
    requestStatus === STATUSES.DATA_FOUND ||
    requestStatus === STATUSES.DOWNLOAD_READY
  ) {
    // TODO: only send if the company allows us to. skip for now
    // body = await dataEmail(
    //   `${permissionSettingsFrontendURL}/home?id_token=${jsonwebtoken.sign(
    //     {
    //       sub: request.id,
    //       iss: request.companyId,
    //       email,
    //       iat: Date.now(),
    //     },
    //     gmFakePrivateKey,
    //     {
    //       algorithm: 'RS256',
    //     },
    //   )}`,
    //   request.date,
    //   request.companyId,
    //   request.requestType,
    // );
  } else if (requestStatus === STATUSES.ERROR) {
    // TODO: only send if the company allows us to. skip for now
    // body = await errorEmail(
    //   `${permissionSettingsFrontendURL}/home?id_token=${jsonwebtoken.sign(
    //     {
    //       sub: request.id,
    //       iss: request.companyId,
    //       email,
    //       iat: Date.now(),
    //     },
    //     gmFakePrivateKey,
    //     {
    //       algorithm: 'RS256',
    //     },
    //   )}`,
    //   request.date,
    //   request.companyId,
    // );
  } else if (requestStatus === STATUSES.PENDING) {
    body = await pendingEmail({
      user: request,
      date: request.date,
      companyId: request.companyId,
    });
  } else {
    // TODO: only send if the company allows us to. skip for now
    // body = await noDataEmail(request.date, request.companyId);
  }

  if (!body) {
    return;
  }

  await sendEmail({
    to: email,
    subject: 'Your data request',
    body,
  });
}

export default async function updateRequest(message, {accept, reject}, {log}) {
  const report = CosmosUpdateRequestStatusOK.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid CosmosUpdateRequestStatusOK message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {requestId, status} = CosmosUpdateRequestStatusOK.parse(message);
  let request = await getRequest(requestId);
  if (!request) {
    log.error(`No request found with requestId ${requestId}`);
    accept();
    return;
  }

  request = await updateUserColumn(
    requestId,
    'request_fulfillment_status',
    status,
  );

  await sendRelevantEmail(request);

  accept();
}
