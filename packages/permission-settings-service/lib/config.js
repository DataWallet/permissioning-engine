import {resolve, join} from 'path';
import dotenv from 'dotenv';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

// eslint-disable-next-line import/prefer-default-export
export const port = Number(process.env.PORT) || 5000;
