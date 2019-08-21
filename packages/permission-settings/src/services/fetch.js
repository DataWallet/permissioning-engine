import {BACK_END_URL} from '@datawallet/constants/urls';

export default function fetch(url, args) {
  return window.fetch(`${BACK_END_URL}/${url}`, args);
}
