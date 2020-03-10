import debug from 'debug';
import uniq from 'lodash/uniq';
import {ACTIONS, ACTION_NOUNS} from '@datawallet/constants/cosmos';
import {minRequirements} from '@datawallet/common/shared/ccpa-min-requirements';
import fetch from 'node-fetch';
import getPublicData from '../helpers/company-data';
import {url, recaptcha} from '../config';
import {createUser} from '../models/user';
import sendEmail from '../helpers/email';
import isAddress from '../helpers/address';
import {confirmEmail} from '../helpers/templates';

const log = debug('request-service:request');

async function sendConfirmationEmail(user, {id, code}, callback) {
  const {id: userID, companyId} = user;
  const to = id;
  const publicData = await getPublicData(companyId);
  const subject = `Your confirmation link from ${publicData.name}`;
  const link = `${url.backend}/data-lookup/confirm?id=${userID}&email=${id}&code=${code}&callback=${callback}`;
  const body = await confirmEmail({user, link, companyId});

  await sendEmail({to, subject, body});
}

/**
 *
 * @param {string[]} xs
 */
function trimAndUniq(xs) {
  return uniq(xs.filter(Boolean).map(x => x.replace(/\s/g, '')));
}

export default async function request(req, res) {
  const {
    requestType,
    emails: allEmails,
    addresses: allAddresses,
    phones: allPhones,
    identity,
    companyId,
    captchaResponse,
  } = req.body;

  if (!Object.values(ACTIONS).includes(requestType)) {
    res.status(400).json({
      error: `Invalid requestType (expected one of ${Object.values(ACTIONS)}).`,
    });
    return;
  }

  const requiredIdentityPieces = minRequirements(requestType);
  const emails = trimAndUniq(allEmails);
  const addresses = allAddresses.filter(isAddress);
  const phones = trimAndUniq(allPhones);
  const identityLength = identity.firstName && identity.lastName ? 1 : 0;

  const captchaVerificationResponse = await fetch(recaptcha.verificationUrl, {
    method: 'POST',
    body: new URLSearchParams({
      secret: recaptcha.secret,
      response: captchaResponse,
    }),
  }).then(x => x.json());

  if (!captchaVerificationResponse.success) {
    log(
      `recaptcha errors:\n${captchaVerificationResponse['error-codes'].join(
        '\n',
      )}`,
    );
    res.status(403).json({
      error: 'You failed the reCAPTCHA. Please click continue to try again.',
    });
    return;
  }

  // ccpa requirement
  if (!emails || !emails[0]) {
    res.status(400).json({
      error: `Primary email is required before we can process your ${ACTION_NOUNS[requestType]} request.`,
    });
    return;
  }

  if (
    emails.length + phones.length + addresses.length + identityLength <
    requiredIdentityPieces
  ) {
    res.status(400).json({
      error: `At least one email and ${requiredIdentityPieces -
        1} identifiable pieces of information are required before we can process your ${
        ACTION_NOUNS[requestType]
      } request.`,
    });
    return;
  }

  try {
    const user = await createUser({
      requestType,
      companyId,
      emails,
      addresses,
      phones,
      identity,
    });

    if (req.body.account) {
      // do not send the first email when triggering the request from the account flow
      // instead return the unique id associated with the request so we can move to the confirm page
      res.status(200).json({id: user.id});
    } else {
      await sendConfirmationEmail(user, user.emails[0], req.query.callback);
      res.status(200).send();
    }
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
