import debug from 'debug';
import {createUser} from '../helpers/user';
import sendEmail from '../helpers/email';
import {url} from '../config';
import {primaryEmail} from '../templates/emails';

const log = debug('request-service:request');

function generateLink(id, code, callback) {
  return `${url.backend}/confirm?id=${id}&code=${code}&callback=${callback}`;
}

async function sendConfirmationEmail({id, code}, callback) {
  const to = id;
  const subject = 'Your confirmation link from GM';
  const link = generateLink(id, code, callback);
  const body = primaryEmail(link);

  await sendEmail({to, subject, body});
}

export default async function request(req, res) {
  try {
    const user = await createUser(req.body);
    await sendConfirmationEmail(user.emails[0], req.query.callback);

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
