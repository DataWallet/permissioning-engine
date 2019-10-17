import jsonwebtoken from 'jsonwebtoken';

import {FRONT_END_URL as permissionSettingsFrontendURL} from '@datawallet/constants/urls';
import {gmFakePrivateKey} from '@datawallet/common/utils/keys';

import {getUser as getRequest} from '../models/user';
import sendEmail from '../helpers/email';
import {dataEmail, noDataEmail} from '../helpers/templates';

export default async function updateRequest(message) {
  const {downloadURL, requestId} = message.body;
  const request = await getRequest(requestId);
  const email = request.emails[0].id;
  await sendEmail({
    to: email,
    subject: 'Your data lookup',
    body: downloadURL
      ? await dataEmail(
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
        )
      : await noDataEmail(request.date, request.companyId),
  });
}
