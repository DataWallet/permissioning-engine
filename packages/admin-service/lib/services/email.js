import nodemailer from 'nodemailer';
import debug from 'debug';
import differenceInHours from 'date-fns/differenceInHours';
import {isTest, isLive} from '@datawallet/constants/environment';
import getEmailTemplateFromS3 from '@datawallet/common/node/aws/get-s3-email-template';
import replaceTemplate from '@datawallet/common/utils/replace-email-template';
import {email as emailSecrets, aws} from '../config';
import {
  getAllByUserId,
  updateSentAt,
  EMAIL_TYPES,
} from '../models/user-emails-sent';
import {findUser} from '../models/user';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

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
  [EMAIL_TYPES.INTEGRATION_ERROR]: 'integration-error.html',
  [EMAIL_TYPES.REGISTER]: 'register.html',
  [EMAIL_TYPES.NEW_COMPANY]: 'new-company.html',
};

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

  const html = replaceTemplate(
    await getEmailTemplateFromS3({
      awsCredentials,
      fileName: TEMPLATES[type],
      directory: 'admin',
    }),
    data,
  );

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
