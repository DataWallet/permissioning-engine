// import jsonwebtoken from 'jsonwebtoken';

import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {
  // FRONT_END_URL as permissionSettingsFrontendURL,
  NO_ACCOUNT_FRONT_END_URL as noAccountFrontendURL,
} from '@datawallet/constants/urls';
import {STATUSES, ACTIONS} from '@datawallet/constants/cosmos';
// import {gmFakePrivateKey} from '@datawallet/common/utils/keys';

import {CONFIRMED} from '@datawallet/common/shared/request-service-statuses';
import {getUser as getRequest, updateUserColumn} from '../models/user';
import sendEmail from '../helpers/email';
import {
  // dataEmail,
  // noDataEmail,
  // errorEmail,
  pendingEmail,
  continueFormEmail,
  doNotSellAcknowledgedEmail,
  doNotSellErrorEmail,
} from '../helpers/templates';

/**
 *
 * @param {import('../models/user').User} request
 */
export async function sendRelevantEmail(request) {
  const {
    requestStatus,
    requestType,
    companyId,
    emails,
    createdAt,
    error,
  } = request;
  const email = emails[0].id;

  if (requestType === ACTIONS.DO_NOT_SELL) {
    let body;
    if (error) {
      body = await doNotSellErrorEmail({
        companyId,
        date: createdAt,
        error,
        link: noAccountFrontendURL,
      });
    } else {
      body = await doNotSellAcknowledgedEmail({companyId, date: createdAt});
    }
    await sendEmail({
      to: email,
      subject: 'Your do not sell request',
      body,
    });
    return;
  }

  const {status} = request;
  let body;
  if (status !== CONFIRMED) {
    const link = `${noAccountFrontendURL}/confirm-identity/${request.id}?cid=${request.companyId}`;
    body = await continueFormEmail({
      user: request,
      link,
      date: request.createdAt,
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
      date: request.createdAt,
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

  const {requestId, status, error} = CosmosUpdateRequestStatusOK.parse(message);
  let request = await getRequest(requestId);
  if (!request) {
    log.error(`No request found with requestId ${requestId}`);
    accept();
    return;
  }

  await updateUserColumn(requestId, 'updated_at', new Date());

  request = await updateUserColumn(
    requestId,
    'request_fulfillment_status',
    status,
  );
  if (error) {
    request = await updateUserColumn(requestId, 'error', error);
  }

  await sendRelevantEmail(request);

  accept();
}
