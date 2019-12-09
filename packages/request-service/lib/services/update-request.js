import debug from 'debug';
import uniq from 'lodash/uniq';
import isEqual from 'lodash/isEqual';
import {appendIdentities, getUser} from '../models/user';
import isAddress from '../helpers/address';

const log = debug('request-service:request');

export default async function updateRequest(req, res) {
  const {
    emails: allEmails,
    addresses: allAddresses,
    phones: allPhones,
    userId,
  } = req.body;

  const emails = uniq(allEmails).filter(Boolean);
  const phones = uniq(allPhones).filter(Boolean);
  const addresses = allAddresses.filter(isAddress);

  try {
    const user = await getUser(userId);
    const newEmails = emails.filter(
      email => !user.emails.map(x => x.id).includes(email),
    );
    const newPhones = phones.filter(
      phone => !user.phones.map(x => x.id).includes(phone),
    );
    const newAddresses = addresses.filter(
      address => !user.addresses.some(x => isEqual(x, address)),
    );

    if (newEmails.length || newPhones.length || newAddresses.length) {
      await appendIdentities(user.id, {
        emails: newEmails,
        phones: newPhones,
        addresses: newAddresses,
      });
    }

    res.json(201).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
