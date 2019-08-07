import fetch from './fetch';

// eslint-disable-next-line import/prefer-default-export
export async function getActivity(userId) {
  const response = await fetch(`users/${userId}/activity`);
  const result = await response.json();
  return result;
}
