import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {
  // FRONT_END_URL as permissionSettingsFrontendURL,
  NO_ACCOUNT_FRONT_END_URL as noAccountFrontendURL,
} from '@datawallet/constants/urls';
import {STATUSES, ACTIONS} from '@datawallet/constants/cosmos';

import {CONFIRMED} from '@datawallet/common/shared/request-service-statuses';
import {getUser as getRequest, updateUserColumn} from '../models/user';
import sendEmail from '../helpers/email';
import {
  dataEmail,
  noDataEmail,
  errorEmail,
  pendingEmail,
  continueFormEmail,
  doNotSellAcknowledgedEmail,
  doNotSellErrorEmail,
  rectifyAcknowledgedEmail,
  rectifyErrorEmail,
} from '../helpers/templates';
import getPublicData from '../helpers/company-data';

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
    status,
    downloadURL,
    id,
  } = request;
  const email = emails[0].id;

  const info = await getPublicData(companyId);

  // Default is `true`, but it could be `undefined` for legacy reasons
  // so prevent truthyness check and compare to `false` instead
  const shouldSendOptionalEmails = info.sendEmailsToUsers !== false;
  let isOptional = true;

  let body;
  let prefix = 'data';
  if (status !== CONFIRMED) {
    isOptional = false;
    body = await continueFormEmail({
      user: request,
      link: `${noAccountFrontendURL}/confirm-identity/${request.id}?cid=${companyId}`,
      date: createdAt,
      companyId,
    });
  } else if (requestStatus === STATUSES.ACKNOWLEDGED) {
    if (requestType === ACTIONS.DO_NOT_SELL) {
      prefix = 'do-not-sell';
      body = await doNotSellAcknowledgedEmail({companyId, date: createdAt});
    } else if (requestType === ACTIONS.RECTIFY) {
      prefix = 'rectification';
      body = await rectifyAcknowledgedEmail({companyId, date: createdAt});
    }
  } else if (
    requestStatus === STATUSES.DATA_FOUND ||
    requestStatus === STATUSES.DOWNLOAD_READY ||
    requestStatus === STATUSES.DELETED
  ) {
    body = await dataEmail({
      companyId,
      requestType,
      link: downloadURL,
      date: createdAt,
      user: request,
    });
  } else if (requestStatus === STATUSES.ERROR) {
    if (requestType === ACTIONS.DO_NOT_SELL) {
      prefix = 'do-not-sell';
      body = await doNotSellErrorEmail({
        companyId,
        date: createdAt,
        error,
        link: `${noAccountFrontendURL}?cid=${companyId}`,
      });
    } else if (requestType === ACTIONS.RECTIFY) {
      prefix = 'rectification';
      body = await rectifyErrorEmail({
        companyId,
        date: createdAt,
        error,
        link: `${noAccountFrontendURL}?cid=${companyId}`,
      });
    } else {
      body = await errorEmail({
        user: request,
        companyId,
        date: createdAt,
        error,
        link: `${noAccountFrontendURL}?cid=${companyId}`,
      });
    }
  } else if (requestStatus === STATUSES.PENDING) {
    body = await pendingEmail({
      user: request,
      date: createdAt,
      companyId,
    });
  } else {
    body = await noDataEmail({
      user: request,
      companyId,
      error,
      date: createdAt,
    });
  }

  if (!body || (isOptional && !shouldSendOptionalEmails)) {
    return;
  }

  await sendEmail({
    to: email,
    requestId: id,
    subject: `Your ${prefix} request`,
    body,
    companyId,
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

  const {
    requestId,
    status,
    error,
    downloadURL,
    txDetails,
  } = CosmosUpdateRequestStatusOK.parse(message);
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

  await sendRelevantEmail({
    ...request,
    downloadURL,
    txDetails,
  });

  accept();
}
