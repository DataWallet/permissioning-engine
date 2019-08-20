import {isStaging, isDev} from './environment';

export const DOMAIN = isStaging ? 'pnyks' : 'datawallet';

export const BACK_END_URL = isDev
  ? process.env.BACK_END_URL || 'http://localhost:5000'
  : `https://permission-backend.${DOMAIN}.com`;

export const FRONT_END_URL = isDev
  ? process.env.FRONT_END_URL || 'http://localhost:1234'
  : `https://permissions-settings.${DOMAIN}.com`;

export const DUMMY_COMPANY_URL = isDev
  ? process.env.DUMMY_COMPANY_URL || 'http://localhost:7777'
  : `https://dummy-co.${DOMAIN}.com`;

export const COSMOS_REST_URL =
  process.env.COSMOS_REST_URL ||
  // todo: remove this shit process.env.BACKEND_URL since it's confusing
  process.env.BACKEND_URL ||
  'http://localhost:1317';
