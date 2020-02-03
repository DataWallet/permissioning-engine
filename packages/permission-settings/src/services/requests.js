export async function getRequests(userId, fetch) {
  const response = await fetch(`requests/${userId}`);
  const result = await response.json();
  return result;
}

export function createRequest(userId, action, dataPointGroupIds, fetch) {
  return fetch(`requests/${userId}`, {
    method: 'POST',
    body: JSON.stringify({action, dataPointGroupIds}),
  });
}
