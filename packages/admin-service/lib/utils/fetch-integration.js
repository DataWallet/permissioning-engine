import fetch from 'node-fetch';

function encodeParams(params) {
  let res = '';

  Object.keys(params).forEach((paramKey, i) => {
    const symbol = i > 0 ? '&' : '';
    const paramValue = encodeURIComponent(params[paramKey]);
    res += `${symbol}${paramKey}=${paramValue}`;
  });

  return res;
}

export default function fetchIntegration({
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

  if (options.body) {
    const contentType =
      options.headers && options.headers['Content-Type']
        ? options.headers['Content-Type']
        : null;

    switch (contentType) {
      case 'application/x-www-form-urlencoded':
        options.body = encodeParams(options.body);
        break;
      case 'application/json':
        options.body = JSON.stringify(options.body);
        break;
      default:
        break;
    }
  }

  const encodedParams = encodeParams(params);
  const url = `${path}${encodedParams && '?'}${encodedParams}`;

  return fetch(url, options).then(async response => {
    const raw = await response.text();

    try {
      return JSON.parse(raw);
    } catch (e) {
      return raw;
    }
  });
}
