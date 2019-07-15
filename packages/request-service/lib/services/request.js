import generate from 'nanoid/generate';
import redis from '../redis';

const send = async () => {};
const generateCode = () => generate('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6);

async function createUser(id, code) {
  const existing = await redis.get(`user:${id}`);

  if (existing && existing.status === 'confirmed') {
    throw new Error('A user with this ID was already confirmed');
  }

  const user = JSON.stringify({
    code,
    status: 'waiting',
    date: Date.now(),
  });

  return redis.set(`user:${id}`, user);
}

async function sendConfirmationEmail(email, code) {
  await createUser(email);

  const message = `
    YOUR CODE: ${code}
  `;

  // @TODO: emails
  await send(message);
}

async function sendConfirmationPhone(phone, code) {
  await createUser(phone, code);

  const message = `
    YOUR CODE: ${code}
  `;

  // @TODO: twilio
  await send(message);
}

export default async function request(req, res) {
  const user = req.body;

  if (!user.email && !user.phone) {
    res.status(400).send();
  }

  const code = generateCode();

  try {
    if (user.email) {
      await sendConfirmationEmail(user.email, code);
    } else if (user.phone) {
      await sendConfirmationPhone(user.phone, code);
    }
  } catch (e) {
    res.status(500).json({error: e.message});
  }

  res.status(200).send();
}
