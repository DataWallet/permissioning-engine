import {resolve, join} from 'path';
import dotenv from 'dotenv';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

export const port = Number(process.env.PORT) || 5005;

const {COSMOS_REST_URL} = require('@datawallet/constants/urls'); // eslint-disable-line

export const cosmosRestUrl = COSMOS_REST_URL;
export const postgresSchema = process.env.PGSCHEMA || 'signing_service.';
