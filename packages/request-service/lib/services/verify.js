import debug from 'debug';
import {url} from '../config';
import sendEmail from '../helpers/email';
import sendPhone from '../helpers/phone';
import {getUser} from '../models/user';
import {confirmEmail} from '../helpers/templates';
import getPublicData from '../helpers/company-data';

const log = debug('request-service:verify');

async function sendConfirmationEmail(user, {id, code}, callback) {
  const {id: userID, companyId} = user;
  const to = id;
  const publicData = await getPublicData(companyId);
  const subject = `Your confirmation link from ${publicData.name}`;
  const link = `${url.backend}/data-lookup/confirm?id=${userID}&email=${id}&code=${code}&callback=${callback}`;
  const body = await confirmEmail(link);

  await sendEmail({to, subject, body});
}

async function sendConfirmationPhone(user, {id, code}) {
  const {companyId} = user;
  const to = id;
  const publicData = await getPublicData(companyId);
  const body = `Your ${publicData.name} confirmation code is: ${code}`;

  log(body);

  await sendPhone({to, body});
}

export default async function verify(req, res) {
  const {id, email, phone} = req.body;

  try {
    const user = await getUser(id);

    if (!user) {
      throw new Error(`user ${id} does not exist`);
    }

    if (email) {
      const emailData = user.emails.find(e => e.id === email);
      await sendConfirmationEmail(user, emailData, req.query.callback);
    } else if (phone) {
      const phoneData = user.phones.find(p => p.id === phone);
      await sendConfirmationPhone(user, phoneData);
    }

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
