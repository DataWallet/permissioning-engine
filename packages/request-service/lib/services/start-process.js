import {send} from '@datawallet/bus-stop';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {withTransaction} from '@datawallet/common/node/postgres/query';
import omitBy from 'lodash/omitBy';

import {getUser, CONFIRMED, updateUserColumn} from '../models/user';
import getPublicData from '../helpers/company-data';
import {doNotSellEmail} from '../helpers/templates';
import sendEmail from '../helpers/email';

async function sendRequestSuccessfulEmail({companyId, email}) {
  const publicData = await getPublicData(companyId);
  const subject = `Your do not sell request to ${publicData.name} has been received successfully`;
  const body = await doNotSellEmail({companyId});
  await sendEmail({to: email, subject, body});
}

function isFullyConfirmed(user) {
  const areEmailsConfirmed = user.emails.every(e => e.status === CONFIRMED);
  const arePhonesConfirmed = user.phones.every(p => p.status === CONFIRMED);

  return areEmailsConfirmed && arePhonesConfirmed;
}

function isKindaTruthy(any) {
  if (Array.isArray(any)) {
    return any.filter(Boolean).length;
  }
  if (typeof any === 'object') {
    return isKindaTruthy(Object.values(any));
  }
  return Boolean(any);
}

export default async function startLookupProcess(req, res) {
  const {userId} = req.body;
  const user = await getUser(userId);

  if (!isFullyConfirmed(user)) {
    res.status(403).send({error: 'Not fully confirmed'});
    return;
  }

  await withTransaction(query =>
    Promise.all([updateUserColumn(userId, 'status', CONFIRMED, query)]),
  );

  let payload;
  if (user.requestType === ACTIONS.DO_NOT_SELL) {
    const email = user.emails[0].id;
    await sendRequestSuccessfulEmail({
      companyId: user.companyId,
      email,
    });
    payload = {email, dataPointGroupIds: ['*']};
  } else {
    payload = {
      dataPointGroupIds: ['*'],
      lookupData: omitBy(
        {
          emails: user.emails.map(x => x.id),
          phones: user.phones.map(x => x.id),
          identity: user.identity,
          addresses: user.addresses,
        },
        isKindaTruthy,
      ),
    };
  }

  await send(
    NewRequest.serialize({
      type: user.requestType,
      requestId: user.id,
      userId: user.id,
      companyId: user.companyId,
      payload,
      correlationId: req.traceId,
    }),
  );

  res.status(201).send();
}
