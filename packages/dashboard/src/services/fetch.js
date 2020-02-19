import {
  ADMIN_SERVICE_URL,
  STRIPE_SERVICE_URL,
} from '@datawallet/constants/urls';

const STRIPE_ROUTES = ['subscription', 'payment_methods'];

export default function fetch(url, args) {
  const trimmedUrl = url.charAt(0) === '/' ? url.substring(1) : url;
  let serviceUrl = ADMIN_SERVICE_URL;
  console.log(trimmedUrl);
  if (STRIPE_ROUTES.find(r => trimmedUrl.indexOf(r) === 0)) {
    serviceUrl = STRIPE_SERVICE_URL;
  }
  return window.fetch(`${serviceUrl}/${trimmedUrl}`, args);
}
