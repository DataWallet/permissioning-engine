import {readdirSync} from 'fs';
import debug from 'debug';
import {join, resolve} from 'path';
import Email from 'email-templates';
import {email as emailSecrets} from '../config';
import {EMAIL_TYPES, updateSentAt} from '../models/user-emails-sent';

const log = debug('admin-service:services:email');

const FROM = 'noreply@datawallet.com';

const transport = {
  logger: true,
  host: emailSecrets.url,
  port: 465,
  secure: true,
  auth: {
    user: emailSecrets.user,
    pass: emailSecrets.password,
  },
};

const templates = readdirSync(join(__dirname, 'emails')).reduce(
  (acc, fileName) => {
    const template = fileName.split('.')[0];
    acc[template] = join(__dirname, 'emails', fileName);
    return acc;
  },
  {},
);

log(
  `Loaded ${Object.keys(templates).length} email templates (${Object.keys(
    templates,
  ).join(', ')})`,
);

const email = new Email({
  message: {},
  views: {
    root: resolve(__dirname, 'emails'),
    options: {
      extension: 'hbs',
    },
  },
  juice: true,
  juiceResources: {
    preserveInportant: true,
    webResources: {
      relativeTo: join(__dirname, 'emails', 'static'),
    },
  },
  send: true, // USE THIS TO SEND IN DEV MODE
  preview: false,
  transport,
});

/**
 *
 * @param {{
 * to: string
 * template: string
 * from?: string
 * variables?: {[x: string]: any}
 * type: keyof EMAIL_TYPES
 * userId: string
 * }} param0
 */
export default async function sendEmail({
  to,
  template,
  from,
  variables = {},
  type,
  userId,
}) {
  if (type && !EMAIL_TYPES[type]) {
    throw new Error(`Unknown type ${type}`);
  }
  if (!templates[template]) {
    throw new Error(`Unknown template ${template}`);
  }

  return email
    .send({
      template,
      locals: variables,
      message: {
        from: from || FROM,
        to,
      },
    })
    .then(async result => {
      await updateSentAt(userId, type);
      return result;
    });
}
