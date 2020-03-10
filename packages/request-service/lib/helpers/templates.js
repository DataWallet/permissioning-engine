import format from 'date-fns/format';
import {addMonths} from 'date-fns';
import {isLive} from '@datawallet/constants/environment';
import getEmailTemplateFromS3 from '@datawallet/common/node/aws/get-s3-email-template';
import replaceTemplate from '@datawallet/common/utils/replace-email-template';
import getPublicData from './company-data';
import {getLogoImage} from './company-personalization';
import {aws} from '../config';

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
  do_not_sell: 'do-not-sell.html',
  do_not_sell_acknowledged: 'do-not-sell-acknowledged.html',
  do_not_sell_error: 'do-not-sell-error.html',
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

export async function confirmEmail({user, link, companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${TEMPLATES.confirm_primary}`,
      awsCredentials,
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
    },
    shouldIgnoreMissingUserfullName,
  );
}

export async function dataEmail({user, link, date, companyId, requestType}) {
  const start = format(date, DATE_FORMAT);
  const end = format(addMonths(date, 1), DATE_FORMAT);
  const templateName =
    requestType === 'delete' ? TEMPLATES.data_deleted : TEMPLATES.data_found;

  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${templateName}`,
      awsCredentials,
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

export async function noDataEmail({user, date, companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${TEMPLATES.data_not_found}`,
      awsCredentials,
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

export async function errorEmail({user, link, date, companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${TEMPLATES.error}`,
      awsCredentials,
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
    },
    shouldIgnoreMissingUserfullName,
  );
}

export async function pendingEmail({user, date, companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${TEMPLATES.pending}`,
      awsCredentials,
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

export async function continueFormEmail({user, link, date, companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${TEMPLATES.resume}`,
      awsCredentials,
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

export async function doNotSellEmail({companyId}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${TEMPLATES.do_not_sell}`,
      awsCredentials,
    }),
  ]);

  return replaceTemplate(
    template,
    {
      companyUrl: info.homePageUrl,
      companyLogoUrl: logo,
      companyName: info.name,
    },
    shouldIgnoreMissingUserfullName,
  );
}

export async function doNotSellAcknowledgedEmail({companyId, date}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${TEMPLATES.do_not_sell_acknowledged}`,
      awsCredentials,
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

export async function doNotSellErrorEmail({companyId, date, link, error}) {
  const [logo, info, template] = await Promise.all([
    getLogoImage(companyId),
    getPublicData(companyId),
    getEmailTemplateFromS3({
      Key: `permissioning-engine/no-account-flow/${TEMPLATES.do_not_sell_error}`,
      awsCredentials,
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
