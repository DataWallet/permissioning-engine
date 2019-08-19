import {stringify} from 'querystring';

// @TODO put these in the .env
const SERVICE_URL = 'http://localhost:5000/data-lookup';
const FRONTEND_URL = window.location.origin;

// url the server should redirect to after confirming an identity
// :id will be replaced by the correct ID on the server
const CONFIRM_URL = `${FRONTEND_URL}/confirm-identity/:id`;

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
  return post(`/request?callback=${CONFIRM_URL}`, formData);
}

export function askEmailVerification(id, email) {
  return post(`/verify?callback=${CONFIRM_URL}`, {id, email});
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
