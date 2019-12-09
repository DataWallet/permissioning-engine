import {send} from '@datawallet/bus-stop';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import {ACTIONS} from '@datawallet/constants/cosmos';

import {getUser, CONFIRMED, updateUserColumn} from '../models/user';

function isFullyConfirmed(user) {
  const areEmailsConfirmed = user.emails.every(e => e.status === CONFIRMED);
  const arePhonesConfirmed = user.phones.every(p => p.status === CONFIRMED);

  return areEmailsConfirmed && arePhonesConfirmed;
}

export default async function startLookupProcess(req, res) {
  const id = req.body.userId;
  const user = await getUser(id);

  if (!isFullyConfirmed(user)) {
    res.status(403).send({error: 'Not fully confirmed'});
    return;
  }

  await updateUserColumn(id, 'status', CONFIRMED);
  await send(
    NewRequest.serialize({
      type: ACTIONS.LOOKUP,
      requestId: user.id, // todo: maybe change user table to pending_requests or just requests
      userId: user.id,
      companyId: user.companyId,
      payload: {
        dataPointGroupIds: ['*'],
        lookupData: {
          emails: user.emails.map(x => x.id),
          phones: user.phones.map(x => x.id),
          addresses: user.addresses,
        },
      },
      correlationId: req.traceId,
    }),
  );

  res.status(201).send();
}
