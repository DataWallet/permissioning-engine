import {
  ADMIN_SERVICE_URL,
  STRIPE_SERVICE_URL,
} from '@datawallet/constants/urls';

const STRIPE_ROUTES = [
  'payment_methods',
  'plaid',
  'plans',
  'sources',
  'subscription',
  'invoices',
];

const promises = {};

/**
 *
 * @param {string} url
 * @param {Request} args
 */
export default async function fetch(url, args) {
  const trimmedUrl = url.charAt(0) === '/' ? url.substring(1) : url;
  let serviceUrl = ADMIN_SERVICE_URL;
  if (STRIPE_ROUTES.find(r => trimmedUrl.indexOf(r) === 0)) {
    serviceUrl = STRIPE_SERVICE_URL;
  }

  const path = `${args.path || 'GET'}::${serviceUrl}/${trimmedUrl}`;
  try {
    if (!promises[path]) {
      promises[path] = window.fetch(`${serviceUrl}/${trimmedUrl}`, args);
    }
    return await promises[path]; // return await to make sure we await here.
  } finally {
    delete promises[path];
  }
}
