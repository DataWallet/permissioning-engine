import fetch from 'node-fetch';

function buildURL(path, params = {}) {
  let res = path;

  Object.keys(params).forEach((paramKey, i) => {
    const symbol = i === 0 ? '?' : '&';
    const paramValue = encodeURIComponent(params[paramKey]);
    res += `${symbol}${paramKey}=${paramValue}`;
  });

  return res;
}

export default function fetchSalesforce({
  path,
  accessToken = null,
  params = {},
  fetchOptions = {},
}) {
  const options = {...fetchOptions};

  if (accessToken) {
    options.headers = {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
    };
  }

  return fetch(
    buildURL(path, {
      ...params,
    }),
    options,
  ).then(async response => {
    const raw = await response.text();
    if (response.ok) {
      try {
        return JSON.parse(raw);
      } catch (e) {
        return raw;
      }
    }
    return raw;
  });
}
