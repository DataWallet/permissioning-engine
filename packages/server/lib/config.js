import {resolve, join} from 'path';
import dotenv from 'dotenv';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

const {
  BACK_END_URL,
  FRONT_END_URL,
  DUMMY_COMPANY_URL,
  COSMOS_REST_URL,
} = require('@datawallet/constants/urls'); // eslint-disable-line

export const redis = {
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379,
};

export const cosmosRestUrl = COSMOS_REST_URL;

export const port = Number(process.env.PORT) || 5000;

export const url = {
  backend: BACK_END_URL,
  frontend: FRONT_END_URL,
  dummyCompany: DUMMY_COMPANY_URL,
};

export const email = {
  url: process.env.AWS_SES_URL,
  user: process.env.AWS_SES_USER,
  password: process.env.AWS_SES_PASSWORD,
  support: 'support@datawallet.com',
  default: 'accounts@datawallet.com',
  devs: 'dev@datawallet.com',
};

export const twilio = {
  sid: process.env.TWILIO_SID,
  token: process.env.TWILIO_TOKEN,
  number: process.env.TWILIO_NUMBER,
};

export const postgresDev = {
  host: process.env.PGDEV_HOST || 'localhost',
  database: process.env.PGDEV_DATABASE || 'permissioning_engine',
  user: process.env.PGDEV_USER || 'dw_user',
  password: process.env.PGDEV_PASSWORD || 'dw_pass',
  port: process.env.PGDEV_PORT || '5444',
};