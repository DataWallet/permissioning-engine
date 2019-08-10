import debug from 'debug';
import {getUser} from '../helpers/user';
import sendEmail from '../helpers/email';
import sendPhone from '../helpers/phone';
import {url} from '../config';
import {confirmEmail} from '../templates/emails';

const log = debug('request-service:verify');

async function sendConfirmationEmail(primaryID, {id, code}, callback) {
  const to = id;
  const subject = 'Your confirmation link from GM';
  const link = `${url.backend}/confirm?id=${primaryID}&email=${id}&code=${code}&callback=${callback}`;
  const body = confirmEmail(link);

  await sendEmail({to, subject, body});
}

async function sendConfirmationPhone(primaryID, {id, code}) {
  const to = id;
  const body = `Your GM confirmation code is: ${code}`;

  log(body);

  await sendPhone({to, body});
}

export default async function verify(req, res) {
  const {id, email, phone} = req.body;

  try {
    const user = await getUser(id);

    if (email) {
      const emailData = user.emails.find(e => e.id === email);
      await sendConfirmationEmail(id, emailData, req.query.callback);
    } else if (phone) {
      const phoneData = user.phones.find(p => p.id === phone);
      await sendConfirmationPhone(id, phoneData);
    }

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
