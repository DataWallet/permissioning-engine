import nodemailer from 'nodemailer';
import debug from 'debug';
import differenceInHours from 'date-fns/differenceInHours';
import {isTest} from '@datawallet/constants/environment';
import getEmailTemplateFromS3 from '@datawallet/common/node/aws/get-s3-email-template';
import {email as emailSecrets} from '../config';
import {
  getAllByUserId,
  updateSentAt,
  EMAIL_TYPES,
} from '../models/user-emails-sent';
import {findUser} from '../models/user';

const log = debug('admin-service:services:email');

const FROM = 'noreply@datawallet.com';

const transporter = nodemailer.createTransport({
  logger: true,
  host: emailSecrets.url,
  port: 465,
  secure: true,
  auth: {
    user: emailSecrets.user,
    pass: emailSecrets.password,
  },
});

const TEMPLATES = {
  [EMAIL_TYPES.INVITE]: 'invite-team-member.html',
  [EMAIL_TYPES.RESET_PASSWORD]: 'reset-password.html',
};

/**
 *
 * @param {string} str
 * @param {any} data
 * @param {boolean} loose
 */
const replaceTemplate = (str, data, loose = false) =>
  str.replace(/%%([^%]+?)%%/g, (match, x) => {
    const trimmed = x.trim();
    if (!data || !data[trimmed]) {
      if (!loose) {
        throw new Error(`${trimmed} was not defined in data`);
      }
      return match;
    }
    return data[trimmed];
  });

/**
 *
 * @param {{ userId: string, type: keyof EMAIL_TYPES, subject: string, data?: {}}} param0
 * @param {any} spy
 */
export default async function sendEmail(
  {userId, type, subject, data},
  spy = null,
) {
  if (
    ![userId, type, subject].every(x => typeof x === 'string' && x.length > 0)
  ) {
    throw new Error(
      `Missing proper options expected { userId: string, type: string, subject: string, data: {}}, received: ${JSON.stringify(
        {userId, type, subject, data},
      )}`,
    );
  }

  const user = await findUser({
    id: userId,
  });

  if (!user) {
    throw new Error(`User not found with id ${userId}`);
  }

  const emailsGuard = await getAllByUserId(userId);

  // put a good hour threshhold before resent identical emails?
  const sentRecently = emailsGuard.find(x => x.type === type);
  if (sentRecently && differenceInHours(new Date(), sentRecently.sentAt) < 1) {
    log(`skip! reason: too fast (${userId}, ${type})`);
    return Promise.resolve();
  }

  if (isTest) {
    if (spy) {
      spy({to: user.email, type, subject, data});
    }
    log(`skip! reason: isTest (${userId}, ${type})`);
    return Promise.resolve();
  }

  const Key = `permissioning-engine/admin/${TEMPLATES[type]}`;
  const html = replaceTemplate(await getEmailTemplateFromS3({Key}), data);

  return new Promise((resolve, reject) => {
    transporter.sendMail(
      {
        subject,
        html,
        to: user.email,
        from: FROM,
      },
      (error, info) => {
        if (error) {
          return reject(error);
        }
        return resolve(info);
      },
    );
  }).then(async result => {
    await updateSentAt(userId, type);
    return result;
  });
}
