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
export default async function fetch(url, args = {method: 'GET'}) {
  if (!url) {
    throw new Error(
      `Missing url in fetch, params: ${JSON.stringify({url, args})}`,
    );
  }
  const trimmedUrl = url.charAt(0) === '/' ? url.substring(1) : url;
  let serviceUrl = ADMIN_SERVICE_URL;
  if (STRIPE_ROUTES.find(r => trimmedUrl.indexOf(r) === 0)) {
    serviceUrl = STRIPE_SERVICE_URL;
  }

  const path = `${args.method || 'GET'}::${serviceUrl}/${trimmedUrl}`;
  try {
    if (!promises[path]) {
      promises[path] = window.fetch(`${serviceUrl}/${trimmedUrl}`, args);
    }
    const result = await promises[path];
    // .clone() prevents re-using identical .json() which throws
    // since you can consume one request's body only once.
    return result.clone();
  } finally {
    // basically throttle identical requests to 150ms
    setTimeout(() => {
      delete promises[path];
    }, 150);
  }
}
