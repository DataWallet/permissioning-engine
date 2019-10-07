import {resolve, join} from 'path';
import dotenv from 'dotenv';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});
const {
  DATA_UPLOAD_BACK_END_URL,
  DATA_UPLOAD_FRONT_END_URL,
} = require('@datawallet/constants/urls'); // eslint-disable-line

export const server = {
  port: process.env.PORT || '5002',
  backendURL: DATA_UPLOAD_BACK_END_URL,
  frontendURL: DATA_UPLOAD_FRONT_END_URL,
};

export const aws = {
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
};

export const postgresSchema = 'data_upload_service.';
