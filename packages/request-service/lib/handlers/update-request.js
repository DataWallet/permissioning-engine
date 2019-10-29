import jsonwebtoken from 'jsonwebtoken';

import {FRONT_END_URL as permissionSettingsFrontendURL} from '@datawallet/constants/urls';
import {STATUSES} from '@datawallet/constants/cosmos';
import {gmFakePrivateKey} from '@datawallet/common/utils/keys';

import {getUser as getRequest} from '../models/user';
import sendEmail from '../helpers/email';
import {dataEmail, noDataEmail, errorEmail} from '../helpers/templates';

export default async function updateRequest(message) {
  const {requestId, status} = message.body;
  const request = await getRequest(requestId);
  const email = request.emails[0].id;

  let body;
  if (status === STATUSES.DATA_FOUND) {
    body = await dataEmail(
      `${permissionSettingsFrontendURL}/requests/${request.id}?id_token=${jsonwebtoken.sign(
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
      `${permissionSettingsFrontendURL}/requests/${request.id}?id_token=${jsonwebtoken.sign(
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
}
