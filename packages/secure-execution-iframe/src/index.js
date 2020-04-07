import jsonwebtoken from 'jsonwebtoken';
import {BACK_END_URL} from '@datawallet/constants/urls';

function log(companyId, ...rest) {
  // eslint-disable-next-line
  console.log(`[${companyId}][info]:`, ...rest);
}

const ipInfoToken = process.env.IP_INFO_TOKEN;
async function handleIpInfoRequest() {
  try {
    const response = await fetch(`https://ipinfo.io?token=${ipInfoToken}`, {
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    }).then(x => x.json());
    if (response.error) {
      throw new Error(response.error.message);
    }

    return {response};
  } catch (e) {
    return {error: e.message};
  }
}

async function handleRemoteChoice({token, publicIds, optIn}) {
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
    return {error};
  }

  log(companyId, 'success');
  return {};
}

window.addEventListener('message', async event => {
  const {data} = event;
  if (!data || typeof data !== 'object') {
    return;
  }

  const {id, remoteChoice, ipinfo} = data;
  if (!id || !remoteChoice || !ipinfo) {
    return;
  }

  let response = null;
  if (remoteChoice) {
    response = await handleRemoteChoice(remoteChoice);
  } else if (ipinfo) {
    response = await handleIpInfoRequest();
  }
  window.parent.postMessage({id, ...response}, event.origin);
});
