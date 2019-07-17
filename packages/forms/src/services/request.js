const SERVICE_URL = 'http://localhost:5000';

function post(endpoint, data) {
  return fetch(SERVICE_URL + endpoint, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data),
  });
}

export function sendRequestForm(formData) {
  return post('/request', formData);
}

export function sendConfirmationCode(codeData) {
  return post('/confirm', codeData);
}
