import debug from 'debug';
import {url} from '../config';
import sendEmail from '../helpers/email';
import sendPhone from '../helpers/phone';
import {getUser} from '../models/user';
import {confirmEmail} from '../helpers/templates';

const log = debug('request-service:verify');

async function sendConfirmationEmail(userID, {id, code}, callback) {
  const to = id;
  const subject = 'Your confirmation link from Samba TV';
  const link = `${url.backend}/data-lookup/confirm?id=${userID}&email=${id}&code=${code}&callback=${callback}`;
  const body = await confirmEmail(link);

  await sendEmail({to, subject, body});
}

async function sendConfirmationPhone({id, code}) {
  const to = id;
  const body = `Your Samba TV confirmation code is: ${code}`;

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
      await sendConfirmationPhone(phoneData);
    }

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
