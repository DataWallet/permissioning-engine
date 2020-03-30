import debug from 'debug';
import {twiml} from 'twilio';
import {url} from '../config';
import sendEmail from '../helpers/email';
import {sendPhone, callPhone} from '../helpers/phone';
import {getUser, updateUserColumn} from '../models/user';
import {confirmEmail} from '../helpers/templates';
import getPublicData from '../helpers/company-data';

const log = debug('request-service:verify');

async function sendConfirmationEmail(user, {id, code}, callback) {
  const {id: userID, companyId} = user;
  const to = id;
  const publicData = await getPublicData(companyId);
  const subject = `Your confirmation link from ${publicData.name}`;
  const link = `${url.backend}/data-lookup/confirm?id=${userID}&email=${id}&code=${code}&callback=${callback}`;
  const body = await confirmEmail({user, link, companyId});

  await sendEmail({to, subject, body, companyId});
}

const ERR_INVALID_MOBILE_NUMBER = 21614; // https://www.twilio.com/docs/api/errors/21614

async function confirmPhone(user, {id, code}) {
  const {companyId} = user;
  const to = id;
  const publicData = await getPublicData(companyId);
  const body = `Your ${publicData.name} confirmation code is: ${code}`;

  log(body);

  return sendPhone({to, body}).catch(e => {
    if (e.code === ERR_INVALID_MOBILE_NUMBER) {
      const response = new twiml.VoiceResponse();
      response.say(
        {
          loop: 2,
        },
        `Your ${publicData.name} confirmation code is, ${code
          .split('')
          .join(' ')}`,
      );
      return callPhone({
        to,
        message: response.toString(),
      });
    }
    throw e;
  });
}

const FIVE_MINUTES = 1000 * 60 * 5;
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
      const index = user.phones.findIndex(p => p.id === phone);
      const phoneData = user.phones[index];
      if (
        phoneData.lastSent &&
        phoneData.lastSent > Date.now() - FIVE_MINUTES
      ) {
        // bit sneaky, just to rate limit our calls to twilio, this will
        // forward them to the screen where they enter the code.
        res.status(200).send();
        return;
      }

      await confirmPhone(user, phoneData);
      user.phones[index] = {
        ...phoneData,
        lastSent: Date.now(),
      };
      await updateUserColumn(id, 'phones', user.phones);
    }

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
