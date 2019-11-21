import jsonwebtoken from 'jsonwebtoken';

import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {FRONT_END_URL as permissionSettingsFrontendURL} from '@datawallet/constants/urls';
import {STATUSES} from '@datawallet/constants/cosmos';
import {gmFakePrivateKey} from '@datawallet/common/utils/keys';

import {getUser as getRequest} from '../models/user';
import sendEmail from '../helpers/email';
import {dataEmail, noDataEmail, errorEmail} from '../helpers/templates';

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
  const request = await getRequest(requestId);
  if (!request) {
    log.error(`No request found with requestId ${requestId}`);
    accept();
    return;
  }
  const email = request.emails[0].id;

  let body;
  if (status === STATUSES.DATA_FOUND || status === STATUSES.DOWNLOAD_READY) {
    body = await dataEmail(
      `${permissionSettingsFrontendURL}/requests/${
        request.id
      }?id_token=${jsonwebtoken.sign(
        {
          sub: request.id,
          iss: request.companyId,
          email,
          iat: Date.now(),
        },
        gmFakePrivateKey,
        {
          algorithm: 'RS256',
        },
      )}`,
      request.date,
      request.companyId,
    );
  } else if (status === STATUSES.ERROR) {
    body = await errorEmail(
      `${permissionSettingsFrontendURL}/requests/${
        request.id
      }?id_token=${jsonwebtoken.sign(
        {
          sub: request.id,
          iss: request.companyId,
          email,
          iat: Date.now(),
        },
        gmFakePrivateKey,
        {
          algorithm: 'RS256',
        },
      )}`,
      request.date,
      request.companyId,
    );
  } else {
    body = await noDataEmail(request.date, request.companyId);
  }

  await sendEmail({
    to: email,
    subject: 'Your data lookup',
    body,
  });

  accept();
}
