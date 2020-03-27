import jsonwebtoken from 'jsonwebtoken';
import {BACK_END_URL} from '@datawallet/constants/urls';

window.addEventListener('message', async event => {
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

  const {sub: userId} = jsonwebtoken.decode(token);
  const path = optIn ? 'opt-in-to-use-cases' : 'opt-out-from-use-cases';

  const response = await fetch(`${BACK_END_URL}/choices/${userId}/${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(publicIds.map(publicId => ({publicId}))),
  });

  if (!response.ok) {
    window.parent.postMessage(
      {remoteChoice: {id, error: await response.json()}},
      event.origin,
    );
    return;
  }

  window.parent.postMessage({remoteChoice: {id}}, event.origin);
});
