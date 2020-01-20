import twilio from 'twilio';
import {twilio as twilioSecrets} from '../config';

const client = twilio(twilioSecrets.sid, twilioSecrets.token);

/*
  TEST TWILIO NUMBERS (from https://www.twilio.com/docs/iam/test-credentials#test-sms-messages-parameters-From)
  +15005550001	This phone number is invalid.
  +15005550007	This phone number is not owned by your account or is not SMS-capable.
  +15005550008	This number has an SMS message queue that is full.
  +15005550006	This number passes all validation.
*/

export function sendPhone({to, body}) {
  return client.messages.create({to, from: twilioSecrets.number, body});
}

export function callPhone({message, to}) {
  const twimlMessage = new twilio.twiml.VoiceResponse();
  twimlMessage.say(message);

  return client.calls.create({
    twiml: twimlMessage.toString(),
    to,
    from: twilioSecrets.number,
  });
}
