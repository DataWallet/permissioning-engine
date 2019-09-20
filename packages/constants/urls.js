import {isStaging, isDev} from './environment';

export const DOMAIN = isStaging ? 'pnyks' : 'datawallet';

export const BACK_END_URL = isDev
  ? process.env.BACK_END_URL || 'http://localhost:5000'
  : `https://permissions-backend.${DOMAIN}.com`;

export const FRONT_END_URL = isDev
  ? process.env.FRONT_END_URL || 'http://localhost:1234'
  : `https://permission-settings.${DOMAIN}.com`;

export const NO_ACCOUNT_FRONT_END_URL = isDev
  ? process.env.NO_ACCOUNT_FRONT_END_URL || 'http://localhost:1235'
  : `https://no-account-permission-settings.${DOMAIN}.com`;

export const DUMMY_COMPANY_URL = isDev
  ? process.env.DUMMY_COMPANY_URL || 'http://localhost:7777'
  : `https://acme-autos.${DOMAIN}.com`;

export const COSMOS_REST_URL =
  process.env.COSMOS_REST_URL || 'http://localhost:1317';

export const BLOCKCHAIN_EXPLORER_URL = isDev
  ? process.env.BLOCKCHAIN_EXPLORER_URL || 'http://localhost:3000'
  : `https://explorer.${DOMAIN}.com`;

export const DASHBOARD_BACK_END_URL = isDev
  ? process.env.DASHBOARD_BACK_END_URL || 'http://localhost:5001'
  : `https://admin-backend.${DOMAIN}.com`;

export const DASHBOARD_FRONT_END_URL = isDev
  ? process.env.DASHBOARD_FRONT_END_URL || 'http://localhost:1235'
  : `https://dashboard.${DOMAIN}.com`;
