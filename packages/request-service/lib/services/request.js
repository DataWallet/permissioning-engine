import generate from 'nanoid/generate';
import {createUser} from '../helpers/user';
import sendEmail from '../helpers/email';
import {url} from '../config';

const send = async () => {};
const generateCode = () => generate('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6);

async function sendConfirmationEmail(user, code) {
  await createUser(user.email, code, user);

  const to = user.email;
  const subject = 'Confirm your identity';

  const body = `
    <p>YOUR CODE:</p>
    <h1>${code}</h1>

    <a href="${url.frontend}/confirm-identity?code=${code}">Go to this address to confirm your identity</a>
  `;

  await sendEmail({to, subject, body});
}

async function sendConfirmationPhone(user, code) {
  await createUser(user.phone, code, user);

  const message = `
    YOUR CODE: ${code}
  `;

  // @TODO: twilio
  await send(message);
}

export default async function request(req, res) {
  const user = req.body;
  const code = generateCode();

  try {
    if (user.email) {
      await sendConfirmationEmail(user, code);
    } else if (user.phone) {
      await sendConfirmationPhone(user, code);
    } else {
      throw new Error('Not enough information to contact user back');
    }
  } catch (e) {
    res.status(500).json({error: e.message});
  }

  res.status(200).send();
}
