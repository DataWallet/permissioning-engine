import jsonwebtoken from 'jsonwebtoken';
import {BACK_END_URL} from '@datawallet/constants/urls';

function log(companyId, ...rest) {
  console.log(`[${companyId}][info]:`, ...rest);
}

window.addEventListener('message', async event => {
  console.log('iframe receiving', event);
  const {data} = event;
  if (!data || typeof data !== 'object') {
    return;
  }

  const {remoteChoice} = data;
  if (!remoteChoice || typeof remoteChoice !== 'object') {
    return;
  }

  const {
    id,
    payload: [token, publicIds, optIn],
  } = remoteChoice;

  const {sub: userId, iss: companyId} = jsonwebtoken.decode(token);
  const path = optIn ? 'opt-in-to-use-cases' : 'opt-out-from-use-cases';
  log(companyId, path, publicIds);

  const response = await fetch(`${BACK_END_URL}/choices/${userId}/${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(publicIds.map(publicId => ({publicId}))),
  });

  if (!response.ok) {
    const error = await response.json();
    log(companyId, error);
    window.parent.postMessage({remoteChoice: {id, error}}, event.origin);
    return;
  }

  log(companyId, 'success');
  window.parent.postMessage({remoteChoice: {id}}, event.origin);
});
