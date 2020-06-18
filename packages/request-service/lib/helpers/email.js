import nodemailer from 'nodemailer';
import {isProduction} from '@datawallet/constants/environment';
import {email as emailSecrets} from '../config';

const DEFAULT_FROM = 'noreply@datawallet.com';
const DEFAULT_TRANSPORTER = nodemailer.createTransport({
  logger: true,
  host: emailSecrets.url,
  port: 465,
  secure: true,
  auth: {
    user: emailSecrets.user,
    pass: emailSecrets.password,
  },
});

// TODO: move these magical (and secret) strings away from the code.
// for now just AH4R uses this.
const AH4R_ID = 'ad5e8717-3c21-45cf-ac5c-f2b7973f7608';
/**
 *
 * @param {{ companyId: string }} param0
 *
 * @returns {{
 * host: string
 * port: number
 * user: string
 * pass: string
 * secure: boolean
 * from?: string
 * } | null}
 */
async function getSMTPCredentials({companyId}) {
  if (companyId === AH4R_ID) {
    return {
      host: 'smtp.office365.com',
      port: 587,
      user: 'datawallet@malibumgmt.onmicrosoft.com',
      pass: 'Lok22913',
      secure: false, // because it's using 587, nodemailer knows what to do with STARTTLS
      from: 'noreply@ah4r.com',
    };
  }
  return null;
}

const volatileSentEmails = {};
const SENDING_INTERVAL = 15 * 60 * 1000; // 15 minutes

export default async function sendEmail({companyId, to, subject, body, id}) {
  const lastSent = volatileSentEmails[id];
  if (isProduction && lastSent + SENDING_INTERVAL > Date.now()) {
    return;
  }

  const credentials = await getSMTPCredentials({companyId});
  const transporter = credentials
    ? nodemailer.createTransport({
        logger: true,
        host: credentials.host,
        port: credentials.port,
        secure: credentials.secure,
        auth: {
          user: credentials.user,
          pass: credentials.pass,
        },
      })
    : DEFAULT_TRANSPORTER;

  await new Promise((resolve, reject) => {
    transporter.sendMail(
      {
        to,
        subject,
        html: body,
        from: credentials && credentials.from ? credentials.from : DEFAULT_FROM,
      },
      (error, info) => (error ? reject(error) : resolve(info)),
    );
  });

  volatileSentEmails[id] = Date.now();
}
