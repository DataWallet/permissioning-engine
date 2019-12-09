import debug from 'debug';
import uniq from 'lodash/uniq';
import getPublicData from '../helpers/company-data';
import {url} from '../config';
import {createUser} from '../models/user';
import sendEmail from '../helpers/email';
import isAddress from '../helpers/address';
import {confirmEmail} from '../helpers/templates';

const log = debug('request-service:request');

async function sendConfirmationEmail(user, {id, code}, callback) {
  const {id: userID, companyId} = user;
  const to = id;
  const publicData = await getPublicData(companyId);
  const subject = `Your confirmation link from ${publicData.name}`;
  const link = `${url.backend}/data-lookup/confirm?id=${userID}&email=${id}&code=${code}&callback=${callback}`;
  const body = await confirmEmail(link, companyId);

  await sendEmail({to, subject, body});
}

export default async function request(req, res) {
  const {
    emails: allEmails,
    addresses: allAddresses,
    phones: allPhones,
    companyId,
  } = req.body;
  const emails = uniq(allEmails).filter(Boolean);
  const addresses = allAddresses.filter(isAddress);
  const phones = allPhones.filter(Boolean);

  // ccpa requirement
  // TODO change this number to 2when we enable partial data lookups
  if (emails.length + addresses.length + phones.length < 3) {
    res.status(400).json({
      error:
        // TODO change this to two when we enable partial data lookups
        'At least three data points required before we can process your lookup request.',
    });
    return;
  }

  try {
    const user = await createUser({
      companyId,
      emails,
      addresses,
      phones,
    });

    if (req.body.account) {
      // do not send the first email when triggering the request from the account flow
      // instead return the unique id associated with the request so we can move to the confirm page
      res.status(200).json({id: user.id});
    } else {
      await sendConfirmationEmail(user, user.emails[0], req.query.callback);
      res.status(200).send();
    }
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
