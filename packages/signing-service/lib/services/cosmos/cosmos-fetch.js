import fetch from 'isomorphic-fetch';

export default async function cosmosFetch(clusterUrl, url) {
  const response = await fetch(`${clusterUrl}/${url}`)
    .then(cosmosRes => cosmosRes.json())
    .then(json => (json.result ? json.result : json));
  return response;
}
