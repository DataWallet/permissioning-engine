const SERVICE_URL = 'http://localhost:5000';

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
  return post('/request', formData);
}

export function sendConfirmationCode(id, code) {
  return post('/confirm', {id, code});
}
