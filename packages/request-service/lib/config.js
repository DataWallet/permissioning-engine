import {resolve, join} from 'path';
import dotenv from 'dotenv';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

const {
  REQUEST_SERVICE_URL,
  FRONT_END_URL,
} = require('@datawallet/constants/urls'); // eslint-disable-line
const {SUPPORT_EMAIL} = require('@datawallet/constants/contact'); // eslint-disable-line

export const port = Number(process.env.PORT) || 5007;

export const url = {
  backend: REQUEST_SERVICE_URL,
  frontend: FRONT_END_URL,
};

export const email = {
  url: process.env.AWS_SES_URL,
  user: process.env.AWS_SES_USER,
  password: process.env.AWS_SES_PASSWORD,
  support: SUPPORT_EMAIL,
  default: 'accounts@datawallet.com',
  devs: 'dev@datawallet.com',
};

export const twilio = {
  sid: process.env.TWILIO_SID,
  token: process.env.TWILIO_TOKEN,
  number: process.env.TWILIO_NUMBER,
};

export const postgresSchema = 'request_service.';

export const aws = {
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
};

export const recaptcha = {
  verificationUrl: 'https://www.google.com/recaptcha/api/siteverify',
  secret: process.env.RECAPTCHA_SECRET,
};

export const serviceName = 'request-service';
