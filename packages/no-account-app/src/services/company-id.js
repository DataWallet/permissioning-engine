import {} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';

const {searchParams} = new URL(window.location.href);

const DEFAULT_UUID = '00000000-0000-0000-0000-000000000000';
const companyId = (() => {
  const res = searchParams.get('cid');
  if (isDev && !res) {
    console.warn('missing cid in url, using', DEFAULT_UUID); // eslint-disable-line no-console
    return DEFAULT_UUID;
  }
  return res;
})();

// TODO: handle when companyId is not present, show maybe a fallback screen?

const customSubDomain = (() => {
  const {host} = window.location;
  const parts = host.split('.');
  if (parts.length === 3) {
    return null;
  }
  if (isDev) {
    return null;
  }
  return parts[0];
})();

export {companyId, customSubDomain};
