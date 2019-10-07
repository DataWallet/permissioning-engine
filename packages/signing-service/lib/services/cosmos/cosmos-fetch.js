import * as config from '../../config';

export default async function cosmosFetch(url) {
  const response = await fetch(`${config.cosmosRestUrl}/${url}`)
    .then(cosmosRes => cosmosRes.json())
    .then(json => json.result);
  return response;
}
