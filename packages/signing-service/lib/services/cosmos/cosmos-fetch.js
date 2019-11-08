import fetch from 'isomorphic-fetch';

export default function cosmosFetchFactory(clusterUrl) {
  return async function cosmosFetch(url) {
    const response = await fetch(`${clusterUrl}/${url}`)
      .then(cosmosRes => cosmosRes.json())
      .then(json => (json.result ? json.result : json));
    return response;
  };
}
