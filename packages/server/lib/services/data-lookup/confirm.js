import debug from 'debug';
import {ACTIONS} from '@datawallet/constants/cosmos';
import * as config from '../../config';
import {getUser, updateUser, CONFIRMED} from '../../helpers/user';
import initiateRequest from '../initiate-request';

const log = debug('server:confirm');

function isFullyConfirmed(user) {
  const areEmailsConfirmed = user.emails.every(e => e.status === CONFIRMED);
  const arePhonesConfirmed = user.phones.every(p => p.status === CONFIRMED);

  return areEmailsConfirmed && arePhonesConfirmed;
}

function updateIdentity(userData, identity, code) {
  const update = [...userData];
  const index = userData.findIndex(e => e.id === identity);

  if (index < 0) {
    throw new Error(`${identity} was not registered for this user`);
  }

  const state = {...userData[index]};

  if (state.code !== code) {
    throw new Error(`The given code was incorrect`);
  }

  state.status = CONFIRMED;
  state.date = Date.now();

  update[index] = state;

  return update;
}

export default async function confirm(req, res) {
  const id = req.body.id || req.query.id;
  const email = req.body.email || req.query.email;
  const phone = req.body.phone || req.query.phone;
  const code = req.body.code || req.query.code;
  const callback = req.body.callback || req.query.callback;

  try {
    const user = await getUser(id);

    if (email) {
      user.emails = updateIdentity(user.emails, email, code);
    } else if (phone) {
      user.phones = updateIdentity(user.phones, phone, code);
    }

    if (isFullyConfirmed(user)) {
      user.status = CONFIRMED;
      const dataPointGroups = await fetch(
        `${config.cosmosRestUrl}/permissions/data-point-groups`,
      ).then(cosmosRes => cosmosRes.json());
      await initiateRequest({
        userId: user.id,
        dataPointGroupIds: dataPointGroups.map(x => x.id),
        action: ACTIONS.LOOKUP,
        lookupData: {
          emails: user.emails.map(x => x.id),
          phones: user.phones.map(x => x.id),
          addresses: user.addresses,
        },
      });
    }

    await updateUser(id, user);

    log(`user ${id}: "${email || phone}" confirmed`);

    if (callback) {
      res.redirect(callback.replace(':id', id));
    } else {
      res.status(200).send();
    }
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
