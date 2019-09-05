import {DASHBOARD_BACK_END_URL} from '@datawallet/constants/urls';

export default function fetch(url, args) {
  const trimmedUrl = url.charAt(0) === '/' ? url.substring(1) : url;
  return window.fetch(`${DASHBOARD_BACK_END_URL}/${trimmedUrl}`, args);
}
