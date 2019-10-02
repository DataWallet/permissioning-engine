// eslint-disable-next-line import/prefer-default-export
export async function getRequests(userId, fetch) {
  const response = await fetch(`users/${userId}/data-point-group-requests`);
  const result = await response.json();
  return result;
}

export function addRequests(userId, action, dataPointGroupIds, fetch) {
  return fetch(`users/${userId}/data-point-group-requests`, {
    method: 'POST',
    body: JSON.stringify({action, dataPointGroupIds}),
  });
}
