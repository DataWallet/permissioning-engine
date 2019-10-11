import fetch from 'isomorphic-fetch';

export default async function cosmosFetch(clusterUrl, url) {
  const response = await fetch(`${clusterUrl}/${url}`)
    .then(cosmosRes => cosmosRes.json())
    .catch(e => console.log('>>>>', e))
    .then(json => json.result);
  return response;
}
