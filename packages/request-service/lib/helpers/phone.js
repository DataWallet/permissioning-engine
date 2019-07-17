import twilio from 'twilio';
import {twilio as twilioSecrets} from '../config';

const client = twilio(twilioSecrets.sid, twilioSecrets.token);

export default function sendPhone({to, body}) {
  return client.messages.create({to, from: twilioSecrets.number, body});
}
