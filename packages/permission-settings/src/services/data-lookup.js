import {stringify} from 'querystring';
import {BACK_END_URL} from '@datawallet/constants/urls';

const SERVICE_URL = `${BACK_END_URL}/data-lookup`;
// url the server should redirect to after confirming an identity
// :id will be replaced by the correct ID on the server
const CONFIRM_URL = `${window.origin}/confirm-identity/:id`;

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

function post(endpoint, data) {
  return fetch(SERVICE_URL + endpoint, {
    method: 'POST',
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

export function sendRequestForm(formData, callback = CONFIRM_URL) {
  return post(`/request?callback=${callback}`, formData);
}

export function askEmailVerification(id, email, callback = CONFIRM_URL) {
  return post(`/verify?callback=${callback}`, {id, email});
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

export function askDataResults(id) {
  return post('/data', {id});
}

export function removeUserIdentity(id, identity) {
  return post('/remove', {id, ...identity});
}

export function startLookupProcess(id) {
  return post('/start-lookup-process', {id});
}
