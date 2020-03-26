const fetch = require('node-fetch');
const querystring = require('querystring');

// lerna creates bundles that are too big to be used with Lambda@Edge. We don't
// `lerna bootstrap` (ie. have @datawallet/constants in our dependencies) and rely
// on node to find the right package.
// eslint-disable-next-line
const {ADMIN_SERVICE_SUBDOMAIN} = require('@datawallet/constants/urls');

function fetchCompanyIdFromCustomSubDomain(customSubDomain, domain) {
  return fetch
    .default(
      `https://${ADMIN_SERVICE_SUBDOMAIN}.${domain}.com/unprotected/company/${customSubDomain}`,
    )
    .then(x => x.json());
}

module.exports = async function handler(event) {
  const request = event.Records[0].cf.request; // eslint-disable-line
  const host = request.headers.host[0].value; // eslint-disable-line

  const parts = host.split('.');
  if (parts.length === 3) {
    return request;
  }

  const [customSubDomain, , domain] = parts;
  const companyId = await fetchCompanyIdFromCustomSubDomain(
    customSubDomain,
    domain,
  );

  const qs = querystring.parse(request.querystring);
  qs.cid = companyId;
  request.querystring = querystring.stringify(qs);

  return request;
};
