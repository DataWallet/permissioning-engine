import fetch from './fetch';

// eslint-disable-next-line import/prefer-default-export
export async function getRequests(userId) {
  const response = await fetch(`users/${userId}/data-point-requests`);
  const result = await response.json();
  return result;
}
