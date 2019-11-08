import debugConfig from 'debug';

const debug = debugConfig('signing-service:app');

export async function getUserChoices(cosmosFetch, userId) {
  let choices = [];
  try {
    const response = await cosmosFetch(`permissions/users/${userId}/choices`);
    if (response.choices) {
      choices = response.choices;
    }
  } catch (e) {
    debug(e);
  }
  return choices;
}

export function getDataPointGroupRequests(cosmosFetch, userId) {
  return cosmosFetch(`permissions/users/${userId}/data-point-group-requests`);
}
