import {stringify} from 'querystring';
import {REQUEST_SERVICE_URL} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import {ACTIONS} from '@datawallet/constants/cosmos';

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

export {companyId};

const SERVICE_URL = `${REQUEST_SERVICE_URL}/data-lookup`;
// url the server should redirect to after confirming an identity
// :id will be replaced by the correct ID on the server
const CONFIRM_URL = `${window.origin}/confirm-identity/:id?cid=${companyId}`;
const DO_NOT_SELL_DONE_URL = `${window.origin}/wait/${ACTIONS.DO_NOT_SELL}?cid${companyId}`;

function get(endpoint, params) {
  return fetch(`${SERVICE_URL}${endpoint}?${stringify(params)}`, {
    method: 'GET',
  }).then(async res => {
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error);
    }

    return res.json();
  });
}

function jsonRequest(endpoint, data, method) {
  return fetch(SERVICE_URL + endpoint, {
    method,
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data),
  }).then(async res => {
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error);
    }

    const contentType = res.headers.get('content-type');
    return contentType && contentType.includes('application/json')
      ? res.json()
      : res;
  });
}

const post = (endpoint, data) => jsonRequest(endpoint, data, 'POST');
const put = (endpoint, data) => jsonRequest(endpoint, data, 'PUT');

export function sendRequestForm(formData, callback = CONFIRM_URL) {
  formData.companyId = companyId; // eslint-disable-line
  return post(`/request?callback=${encodeURIComponent(callback)}`, formData);
}

export function sendDoNotSellForm({email}, callback = DO_NOT_SELL_DONE_URL) {
  return post(`/do-not-sell?callback=${encodeURIComponent(callback)}`, {
    email,
    companyId,
  });
}

export function askEmailVerification(id, email, callback = CONFIRM_URL) {
  return post(`/verify?callback=${encodeURIComponent(callback)}`, {id, email});
}

export function askPhoneVerification(id, phone) {
  return post(`/verify`, {id, phone});
}

export function sendConfirmationCode(id, phone, code) {
  return post('/confirm', {id, phone, code});
}

export function retrieveUserData(id) {
  return get('/retrieve', {id});
}

export function askDataResults(email) {
  return post('/check-existing', {email});
}

export function removeUserIdentity(id, identity) {
  return post('/remove', {id, ...identity});
}

export function updateUserIdentity(userId, newData) {
  return put('/request', {userId, ...newData});
}

/**
 *
 * @param {{
 * userId: string
 * requestType: import('@datawallet/constants/cosmos').Action
 * }} param0
 */
export function startLookupProcess({userId, requestType}) {
  return post('/start-lookup-process', {userId, requestType});
}
