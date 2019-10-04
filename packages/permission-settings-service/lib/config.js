import {resolve, join} from 'path';
import dotenv from 'dotenv';
import {COSMOS_REST_URL} from '@datawallet/constants/urls';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

export const cosmosRestUrl = COSMOS_REST_URL;

export const port = Number(process.env.PORT) || 5000;

export const redis = {
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379,
};
