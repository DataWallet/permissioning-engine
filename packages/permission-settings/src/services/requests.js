// eslint-disable-next-line import/prefer-default-export
export async function getRequests(fetch) {
  const response = await fetch(`users/data-point-group-requests`);
  const result = await response.json();
  return result;
}

export function addRequests(action, dataPointGroupIds, fetch) {
  return fetch(`users/data-point-group-requests`, {
    method: 'POST',
    body: JSON.stringify({action, dataPointGroupIds}),
  });
}
