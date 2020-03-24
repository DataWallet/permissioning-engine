const fetch = require('node-fetch');

const demoRequest = {
  body: {
    action: 'read-only',
    data: '',
    encoding: 'base64',
    inputTruncated: false,
  },
  clientIp: '188.102.76.6',
  headers: {
    host: [
      {
        key: 'Host',
        value: 'wow.permission-settings.pnyks.com',
      },
    ],
    'user-agent': [
      {
        key: 'User-Agent',
        value:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_13_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.149 Safari/537.36',
      },
    ],
    'sec-fetch-site': [
      {
        key: 'sec-fetch-site',
        value: 'none',
      },
    ],
    'sec-fetch-mode': [
      {
        key: 'sec-fetch-mode',
        value: 'no-cors',
      },
    ],
    'accept-encoding': [
      {
        key: 'accept-encoding',
        value: 'gzip, deflate, br',
      },
    ],
    'accept-language': [
      {
        key: 'accept-language',
        value: 'en-GB,en-US;q=0.9,en;q=0.8',
      },
    ],
    cookie: [
      {
        key: 'cookie',
        value: '__cfduid=dbb3fd50a4567397ad12f2e573a911cca1583315768',
      },
    ],
  },
  method: 'GET',
  querystring: '',
  uri: '/main.bundle.4c4cc6a0e925f1c9dfe8.js.map',
};

function fetchCompanyIdFromCustomSubDomain(customSubDomain, domain) {
  return Promise.resolve('00000000-0000-0000-0000-000000000000');
  // return fetch(`https://admin-backend.${domain}.com/`);
}

module.exports = async function handler(event) {
  const request = event.Records[0].cf.request;
  const host = request.headers.host[0].value;

  const parts = host.split('.');
  if (parts.length === 3) {
    return request;
  }

  const [customSubDomain, subdomain, domain, com] = host;
  const companyId = await fetchCompanyIdFromCustomSubDomain(
    customSubDomain,
    domain,
  );

  request.headers[0].host.value =
    [subdomain, domain, com].join('.') + '?cid=' + companyId;

  console.log(JSON.stringify(request, null, 2));

  return request;
};
