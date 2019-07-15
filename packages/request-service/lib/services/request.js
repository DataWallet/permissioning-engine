import generate from 'nanoid/generate';
import {createUser} from '../helpers/user';

const send = async () => {};
const generateCode = () => generate('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6);

async function sendConfirmationEmail(user, code) {
  await createUser(user.email, code, user);

  const message = `
    YOUR CODE: ${code}
  `;

  // @TODO: emails
  await send(message);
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
