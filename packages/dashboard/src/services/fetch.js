import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';

export default function fetch(url, args) {
  const trimmedUrl = url.charAt(0) === '/' ? url.substring(1) : url;
  return window.fetch(`${ADMIN_SERVICE_URL}/${trimmedUrl}`, args);
}
