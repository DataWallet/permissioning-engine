import {resolve, join} from 'path';
import dotenv from 'dotenv';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

const {BACK_END_URL, FRONT_END_URL} = require('@datawallet/constants/urls'); // eslint-disable-line

export const port = Number(process.env.PORT) || 5000;

export const url = {
  backend: BACK_END_URL,
  frontend: FRONT_END_URL,
};

export const email = {
  url: process.env.AWS_SES_URL,
  user: process.env.AWS_SES_USER,
  password: process.env.AWS_SES_PASSWORD,
  support: 'support@datawallet.com',
  default: 'accounts@datawallet.com',
  devs: 'dev@datawallet.com',
};

export const postgresSchema =
  process.env.PGSCHEMA === undefined
    ? 'request_service.'
    : process.env.PGSCHEMA;
