import debug from 'debug';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {url} from '../config';
import getPublicData from '../helpers/company-data';
import {createUser} from '../models/user';
import sendEmail from '../helpers/email';
import {confirmEmail} from '../helpers/templates';

const log = debug('request-service:request');

async function sendConfirmationEmail(user, {id, code}, callback) {
  const {id: userID, companyId} = user;
  const to = id;
  const publicData = await getPublicData(companyId);
  const subject = `Your confirmation link from ${publicData.name}`;
  const link = `${url.backend}/data-lookup/confirm-do-not-sell?id=${userID}&email=${id}&code=${code}&callback=${callback}`;
  const body = await confirmEmail({user, link, companyId});

  await sendEmail({to, subject, body});
}

export default async function doNotSell(req, res) {
  const {email, companyId} = req.body;
  try {
    const user = await createUser({
      companyId,
      emails: [email],
      requestType: ACTIONS.DO_NOT_SELL,
    });

    await sendConfirmationEmail(user, user.emails[0], req.query.callback);
    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
