import {send} from '@datawallet/bus-stop';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import {ACTIONS} from '@datawallet/constants/cosmos';

import {withTransaction} from '@datawallet/common/node/postgres/query';
import {getUser, CONFIRMED, updateUserColumn} from '../models/user';

function isFullyConfirmed(user) {
  const areEmailsConfirmed = user.emails.every(e => e.status === CONFIRMED);
  const arePhonesConfirmed = user.phones.every(p => p.status === CONFIRMED);

  return areEmailsConfirmed && arePhonesConfirmed;
}

export default async function startLookupProcess(req, res) {
  const {userId, requestType} = req.body;
  const user = await getUser(userId);

  if (!isFullyConfirmed(user)) {
    res.status(403).send({error: 'Not fully confirmed'});
    return;
  }

  if (
    requestType !== ACTIONS.DELETE &&
    requestType !== ACTIONS.DOWNLOAD &&
    requestType !== ACTIONS.LOOKUP
  ) {
    res.status(403).send({error: 'Wrong action'});
    return;
  }

  await withTransaction(query =>
    Promise.all([
      updateUserColumn(userId, 'status', CONFIRMED, query),
      updateUserColumn(userId, 'request_type', requestType, query),
    ]),
  );

  await send(
    NewRequest.serialize({
      type: requestType,
      requestId: user.id, // todo: maybe change user table to pending_requests or just requests
      userId: user.id,
      companyId: user.companyId,
      payload: {
        dataPointGroupIds: ['*'],
        lookupData: {
          emails: user.emails.map(x => x.id),
          phones: user.phones.map(x => x.id),
          identity: user.identity,
          // addresses: user.addresses,
        },
      },
      correlationId: req.traceId,
    }),
  );

  res.status(201).send();
}
