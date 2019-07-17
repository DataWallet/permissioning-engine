import nodemailer from 'nodemailer';
import {email as emailSecrets} from '../config';

const FROM = 'julien@datawallet.com';
const REPLY_TO = 'julien@datawallet.com';

export default function sendEmail({to, subject, body}) {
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

  const html = body;

  return new Promise((resolve, reject) => {
    transporter.sendMail(
      {
        subject,
        html,
        to,
        from: FROM,
        replyTo: REPLY_TO,
      },
      (error, info) => (error ? reject(error) : resolve(info)),
    );
  });
}
