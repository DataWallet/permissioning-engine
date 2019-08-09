import debug from 'debug';
import generate from 'nanoid/generate';
import {createUser} from '../helpers/user';
import sendEmail from '../helpers/email';
import sendPhone from '../helpers/phone';
import {url} from '../config';

const log = debug('request-service:request');
const generateCode = () => generate('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6);
const generateLink = (id, code) =>
  `${url.frontend}/confirm-identity?id=${id}&code=${code}`;

async function sendConfirmationEmail(user, code) {
  await createUser(user.email, code, user);

  const to = user.email;
  const subject = 'Confirm your identity';

  const body = `
    <p>YOUR CODE:</p>
    <h1>${code}</h1>

    <a href="${generateLink(
      user.email,
      code,
    )}">Click here to confirm your identity</a>
  `;

  await sendEmail({to, subject, body});
}

async function sendConfirmationPhone(user, code) {
  await createUser(user.phone, code, user);

  const to = user.phone;
  const body = `YOUR CODE: ${code}. Go to this address to confirm your identity: ${generateLink(
    user.phone,
    code,
  )}`;

  await sendPhone({to, body});
}

export default async function request(req, res) {
  const user = req.body;
  const code = generateCode();

  log(`generated code for user "${user.email || user.phone}": ${code} `);

  try {
    if (user.email) {
      await sendConfirmationEmail(user, code);
    } else if (user.phone) {
      await sendConfirmationPhone(user, code);
    } else {
      throw new Error('Not enough information to contact user back');
    }
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }

  res.status(200).send();
}
