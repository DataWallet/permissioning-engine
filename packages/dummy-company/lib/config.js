import {resolve, join} from 'path';
import dotenv from 'dotenv';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});
const {BACK_END_URL} = require('@datawallet/constants/urls'); // eslint-disable-line

export const port = Number(process.env.PORT) || 7777;
export const url = BACK_END_URL;
