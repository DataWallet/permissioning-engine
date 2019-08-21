import fetch from './fetch';

// eslint-disable-next-line import/prefer-default-export
export async function getRequests(userId) {
  const response = await fetch(`users/${userId}/data-point-group-requests`);
  const result = await response.json();
  return result;
}

export function addRequests(userId, action, dataPointGroupIds) {
  return fetch(`users/${userId}/data-point-group-requests`, {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({action, dataPointGroupIds}),
  });
}
