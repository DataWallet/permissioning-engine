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

export default function fetch(url, args) {
  const trimmedUrl = url.charAt(0) === '/' ? url.substring(1) : url;
  let serviceUrl = ADMIN_SERVICE_URL;
  if (STRIPE_ROUTES.find(r => trimmedUrl.indexOf(r) === 0)) {
    serviceUrl = STRIPE_SERVICE_URL;
  }
  return window.fetch(`${serviceUrl}/${trimmedUrl}`, args);
}
