import {resolve, join} from 'path';
import dotenv from 'dotenv';

export {SIGNING_SERVICE_URL} from '@datawallet/constants/urls';

dotenv.config({
  path: resolve(join(__dirname, '..', '.env')),
});

// eslint-disable-next-line import/prefer-default-export
export const port = Number(process.env.PORT) || 5000;

export const postgresSchema = 'permission_settings.';
export const serviceName = 'permission-settings-service';
