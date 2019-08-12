import {stringify} from 'querystring';

const SERVICE_URL = 'http://localhost:5000';
const FRONTEND_URL = 'http://localhost:1234';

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

    return res;
  });
}

export function sendRequestForm(formData) {
  const callback = `${FRONTEND_URL}/confirm-identity/${formData.emails[0]}`;
  return post(`/request?callback=${callback}`, formData);
}

export function askEmailVerification(id, email) {
  const callback = `${FRONTEND_URL}/confirm-identity/${id}`;
  return post(`/verify?callback=${callback}`, {id, email});
}

export function askPhoneVerification(id, phone) {
  const callback = `${FRONTEND_URL}/confirm-identity/${id}`;
  return post(`/verify?callback=${callback}`, {id, phone});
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
