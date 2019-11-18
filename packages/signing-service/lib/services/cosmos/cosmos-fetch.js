import {stringify} from 'querystring';
import fetch from 'isomorphic-fetch';

export default function cosmosFetchFactory({cosmosRestUrl, companyId}) {
  return async function cosmosFetch(path) {
    const url = `${cosmosRestUrl}/${path}?${stringify({companyId})}`;
    const response = await fetch(url)
      .then(cosmosRes => cosmosRes.json())
      .then(json => (json.result ? json.result : json));
    return response;
  };
}
