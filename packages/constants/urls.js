import {isStaging, isDev} from './environment';

export const DOMAIN = isStaging || isDev ? 'pnyks' : 'datawallet';

/**
 *
 * @param {string} varName
 * @param {number} devPort
 * @param {string} prodSubDomain
 */
const buildWellKnownURL = (varName, devPort, prodSubDomain) =>
  isDev
    ? process.env[varName] || `http://localhost:${devPort}`
    : `https://${prodSubDomain}.${DOMAIN}.com`;

/**
 * @deprecated
 */
export const BACK_END_URL = buildWellKnownURL(
  'BACK_END_URL',
  5000,
  'permissions-backend',
);

export const REQUEST_SERVICE_URL = buildWellKnownURL(
  'REQUEST_SERVICE_URL',
  5007,
  'request-service',
);

export const FRONT_END_URL = buildWellKnownURL(
  'FRONT_END_URL',
  1234,
  'permission-settings',
);

export const NO_ACCOUNT_FRONT_END_URL = buildWellKnownURL(
  'NO_ACCOUNT_FRONT_END_URL',
  1236,
  'requests',
);

export const DUMMY_COMPANY_URL = buildWellKnownURL(
  'DUMMY_COMPANY_URL',
  7777,
  'io-autos',
);

export const COSMOS_REST_URL =
  process.env.COSMOS_REST_URL || 'http://localhost:1317';

export const BLOCKCHAIN_EXPLORER_URL = buildWellKnownURL(
  'BLOCKCHAIN_EXPLORER_URL',
  3000,
  'explorer',
);

export const ADMIN_SERVICE_SUBDOMAIN = 'admin-backend';
export const ADMIN_SERVICE_URL = buildWellKnownURL(
  'ADMIN_SERVICE_URL',
  5001,
  ADMIN_SERVICE_SUBDOMAIN,
);

export const STRIPE_SERVICE_URL = buildWellKnownURL(
  'STRIPE_SERVICE_URL',
  5003,
  'stripe-backend',
);

// todo: idk another way than ngrok for local testing
export const WEBHOOK_URL = isDev
  ? 'https://a536715b.eu.ngrok.io'
  : ADMIN_SERVICE_URL;

export const DASHBOARD_FRONT_END_URL = buildWellKnownURL(
  'DASHBOARD_FRONT_END_URL',
  1235,
  'dashboard',
);

export const DATA_UPLOAD_SERVICE_URL = buildWellKnownURL(
  'DATA_UPLOAD_SERVICE_URL',
  5002,
  'data-upload-service',
);

export const SIGNING_SERVICE_URL = buildWellKnownURL(
  // cosmos reading service
  'SIGNING_SERVICE_URL',
  5005,
  'signing-service',
);

export const DATA_UPLOAD_FRONT_END_URL = buildWellKnownURL(
  'DATA_UPLOAD_FRONT_END_URL',
  1237,
  'up',
);

export const SECURE_EXECUTION_IFRAME_URL = buildWellKnownURL(
  'SECURE_EXECUTION_IFRAME_URL',
  1240,
  'secure-execution-iframe',
);

export const BRAND_S3_BUCKET = `branding.${DOMAIN}.com`;
export const WELL_KNOWN_COMPANY_URLS = {
  image(companyId, imageName) {
    return `${companyId}/${imageName}`;
  },
  personalization(companyId) {
    return `${companyId}/personalization.json`;
  },
  publicData(companyId) {
    return `${companyId}/public.json`;
  },
  translations(companyId, flow) {
    return `${companyId}/translations/${flow}.json`;
  },
};

export const DATA_UPLOAD_HOLDING_BUCKET = `requests-data-uploads-holding.${DOMAIN}.com`;
export const DATA_UPLOAD_BUCKET = `requests-data-uploads.${DOMAIN}.com`;

export const EMAIL_TEMPLATE_BUCKET = `email-templates.${DOMAIN}.com`;

export const TERMS_URL = `https://${DOMAIN}.com/terms`;
export const PRIVACY_URL = `https://${DOMAIN}.com/privacy`;
