import {readFileSync} from 'fs';
import {resolve, join} from 'path';
import dotenv from 'dotenv';
import {isTest, isDev} from '@datawallet/constants/environment';
import {DOMAIN} from '@datawallet/constants/urls';
import stripeFactory from 'stripe';

if (isTest) {
  dotenv.config({
    path: resolve(join(__dirname, '..', '.env-template')),
  });
} else {
  dotenv.config({
    path: resolve(join(__dirname, '..', '.env')),
  });
}

const {
  ADMIN_SERVICE_URL,
  DASHBOARD_FRONT_END_URL,
} = require('@datawallet/constants/urls'); // eslint-disable-line

export const passport = {
  jwt: {
    privateKey: readFileSync(
      join(__dirname, '..', process.env.JWT_ES512_PRIVATE_PEM_PATH),
    ),
    publicKey: readFileSync(
      join(__dirname, '..', process.env.JWT_ES512_PUBLIC_PEM_PATH),
    ),
  },
  atlassian: {
    clientID: process.env.ATLASSIAN_CLIENT_ID,
    clientSecret: process.env.ATLASSIAN_CLIENT_SECRET,
  },
  salesforce: {
    clientID: process.env.SALESFORCE_CLIENT_ID,
    clientSecret: process.env.SALESFORCE_CLIENT_SECRET,
  },
  trello: {
    clientID: process.env.TRELLO_CLIENT_ID,
    clientSecret: process.env.TRELLO_CLIENT_SECRET,
  },
  hubspot: {
    clientID: process.env.HUBSPOT_CLIENT_ID,
    clientSecret: process.env.HUBSPOT_CLIENT_SECRET,
  },
};

export const server = {
  port: +process.env.PORT || 5001,
  sessionSecret: process.env.SESSION_SECRET,
  backendURL: ADMIN_SERVICE_URL,
  frontendURL: DASHBOARD_FRONT_END_URL,
  allowedOrigins: [
    DASHBOARD_FRONT_END_URL,
    ...(isDev
      ? ['http://localhost:8000']
      : [`https://${DOMAIN}.com`, `https://www.${DOMAIN}.com`]),
  ],
};

export const leveldb = {
  name: 'admin-service',
};

export const postgresSchema = 'admin_service.';

export const aws = {
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
};

export const email = {
  url: process.env.AWS_SES_URL,
  user: process.env.AWS_SES_USER,
  password: process.env.AWS_SES_PASSWORD,
};

export const stripe = stripeFactory(process.env.STRIPE_SECRET_KEY);

export const planIds = {
  tierOne: process.env.TIER_ONE_PLAN_ID || 'plan_Gg9jZYdxgHOya4',
};
