import fetch from 'isomorphic-fetch';

import {
  BACK_END_URL,
  REQUEST_SERVICE_URL,
  ADMIN_SERVICE_URL,
  SIGNING_SERVICE_URL,
} from '@datawallet/constants/urls';

async function runCheck(service, url) {
  let count = 0;
  const errorThreshold = 2;
  while (count <= errorThreshold) {
    count += 1;

    const response = await fetch(url); // eslint-disable-line no-await-in-loop
    if (response.ok && (response.status === 200 || response.status === 204)) {
      break;
    }

    if (count < errorThreshold && response.status >= 400) {
      continue; // eslint-disable-line no-continue
    }

    if (response.status >= 500) {
      return `invalid status code received (${response.status}) for health check on ${service}`;
    }

    if (response.status >= 400) {
      return `invalid status code received (${
        response.status
      }) for health check on ${service}: ${await response.text()}`; // eslint-disable-line no-await-in-loop
    }
  }

  return null;
}

export default async function basicServiceHealthChecks() {
  const basicHealthChecks = {
    'permission-settings-service': BACK_END_URL,
    'request-service': REQUEST_SERVICE_URL,
    'admin-backend': ADMIN_SERVICE_URL,
    'signing-service': SIGNING_SERVICE_URL,
  };

  return Promise.all(
    Object.entries(basicHealthChecks).map(async ([service, url]) =>
      runCheck(service, url),
    ),
  ).then(errors => errors.filter(Boolean));
}
