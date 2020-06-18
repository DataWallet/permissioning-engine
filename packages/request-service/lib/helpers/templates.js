import format from 'date-fns/format';
import {addMonths} from 'date-fns';
import {isLive} from '@datawallet/constants/environment';
import getEmailTemplateFromS3 from '@datawallet/common/node/aws/get-s3-email-template';
import replaceTemplate from '@datawallet/common/utils/replace-email-template';
import {NO_ACCOUNT_FRONT_END_URL} from '@datawallet/constants/urls';
import {ACTIONS} from '@datawallet/constants/cosmos';
import getPublicData from './company-data';
import {getLogoImage} from './company-personalization';
import {aws, url} from '../config';
import sendEmail from './email';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

const TEMPLATES = {
  confirm_primary: 'confirm-primary.html',
  data_deleted: 'data-deleted.html',
  data_found: 'data-found.html',
  error: 'error.html',
  data_not_found: 'no-data-found.html',
  pending: 'pending.html',
  resume: 'resume-request.html',
  do_not_sell_acknowledged: 'do-not-sell-acknowledged.html',
  do_not_sell_error: 'do-not-sell-error.html',
  rectify_acknowledged: 'rectify-acknowledged.html',
  rectify_error: 'rectify-error.html',
};

// D MMMM YYYY, HH:mm:ss Z TODO: change to this date format
const DATE_FORMAT = 'd MMMM yyyy';

const shouldIgnoreMissingUserfullName = prop => {
  if (prop !== 'userfullName') {
    return false;
  }
  return true;
};

const userToFullName = (user = {}) => {
  const identity = user.identity || {};
  const name = [identity.firstName, identity.middleNames, identity.lastName]
    .filter(Boolean)
    .join(' ');

  if (name) {
    return ` ${name}`;
  }
  return null;
};

/**
 *
 * @param {{
 * user: import('../models/user').User
 * link: string
 * companyId: string
 * }} param0
 */
export async function confirmEmail({user, link, companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.confirm_primary,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      userfullName: userToFullName(user),
      link,
      noAccountFlowUrl: `${NO_ACCOUNT_FRONT_END_URL}?cid=${companyId}`,
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {{
 * user: import('../models/user').User
 * link: string
 * companyId: string
 * date: Date
 * requestType: import('@datawallet/constants/cosmos').Action
 * }} param0
 */
export async function dataEmail({user, link, date, companyId, requestType}) {
  const start = format(date, DATE_FORMAT);
  const end = format(addMonths(date, 1), DATE_FORMAT);
  const templateName =
    requestType === ACTIONS.DELETE
      ? TEMPLATES.data_deleted
      : TEMPLATES.data_found;

  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: templateName,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      userfullName: userToFullName(user),
      start,
      end,
      link,
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {{
 * user: import('../models/user').User
 * companyId: string
 * date: Date
 * error?: string
 * }} param0
 */
export async function noDataEmail({user, date, companyId, error}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.data_not_found,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      userfullName: userToFullName(user),
      start: format(date, DATE_FORMAT),
      error,
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {{
 * user: import('../models/user').User
 * link: string
 * companyId: string
 * date: Date
 * error: string
 * }} param0
 */
export async function errorEmail({user, link, date, companyId, error}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.error,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      userfullName: userToFullName(user),
      start: format(date, DATE_FORMAT),
      link,
      error,
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {{
 * user: import('../models/user').User
 * companyId: string
 * date: Date
 * }} param0
 */
export async function pendingEmail({user, date, companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.pending,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      userfullName: userToFullName(user),
      start: format(date, DATE_FORMAT),
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {{
 * user: import('../models/user').User
 * link: string
 * companyId: string
 * date: Date
 * }} param0
 */
export async function continueFormEmail({user, link, date, companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.resume,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(template, {
    companyUrl: info.homePageUrl,
    companyLogoUrl: logo,
    companyName: info.name,
    userfullName: userToFullName(user),
    start: format(date, DATE_FORMAT),
    link,
  });
}

/**
 *
 * @param {{
 * companyId: string
 * date: Date
 * }} param0
 */
export async function doNotSellAcknowledgedEmail({companyId, date}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.do_not_sell_acknowledged,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      start: format(date, DATE_FORMAT),
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {{
 * link: string
 * companyId: string
 * date: Date
 * error: string
 * }} param0
 */
export async function doNotSellErrorEmail({companyId, date, link, error}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.do_not_sell_error,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      start: format(date, DATE_FORMAT),
      error,
      link,
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {{
 * companyId: string
 * date: Date
 * }} param0
 */
export async function rectifyAcknowledgedEmail({companyId, date}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.rectify_acknowledged,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      start: format(date, DATE_FORMAT),
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {{
 * link: string
 * companyId: string
 * date: Date
 * error: string
 * }} param0
 */
export async function rectifyErrorEmail({companyId, date, link, error}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      fileName: TEMPLATES.rectify_error,
      directory: 'no-account-flow',
      awsCredentials,
      companyId,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
      start: format(date, DATE_FORMAT),
      error,
      link,
    },
    shouldIgnoreMissingUserfullName,
  );
}

/**
 *
 * @param {import('../models/user').User} user
 * @param {import('../models/user').Identity} identity
 * @param {string} callback
 */
export async function sendConfirmationEmail(user, {id, code}, callback) {
  const {id: userID, companyId} = user;
  const to = id;
  const publicData = await getPublicData(companyId);
  const subject = `Your confirmation link from ${publicData.name}`;
  const link = `${url.backend}/data-lookup/confirm?id=${userID}&email=${id}&code=${code}&callback=${callback}`;
  const body = await confirmEmail({user, link, companyId});

  await sendEmail({to, subject, body, companyId, id: userID});
}
