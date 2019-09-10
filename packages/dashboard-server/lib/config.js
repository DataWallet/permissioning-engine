import {readFileSync} from 'fs';
import {resolve, join} from 'path';
import dotenv from 'dotenv';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});
const {
  DASHBOARD_BACK_END_URL,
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
};

export const server = {
  port: process.env.PORT || '5001',
  sessionSecret: process.env.SESSION_SECRET,
  backendURL: DASHBOARD_BACK_END_URL,
  frontendURL: DASHBOARD_FRONT_END_URL,
};

export const leveldb = {
  name: 'dashboard-server',
};

export const postgres = {
  host: process.env.PGDEV_HOST || 'localhost',
  database: process.env.PGDEV_DATABASE || 'permissioning_engine',
  user: process.env.PGDEV_USER || 'dw_user',
  password: process.env.PGDEV_PASSWORD || 'dw_pass',
  port: +process.env.PGDEV_PORT || 5432,
};

export const aws = {
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
};
