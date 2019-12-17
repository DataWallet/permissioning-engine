import fetch from 'isomorphic-fetch';

import {
  BACK_END_URL,
  REQUEST_SERVICE_URL,
  ADMIN_SERVICE_URL,
  SIGNING_SERVICE_URL,
} from '@datawallet/constants/urls';

export default async function basicServiceHealthChecks() {
  const basicHealthChecks = {
    'permission-settings-service': BACK_END_URL,
    'request-service': REQUEST_SERVICE_URL,
    'admin-backend': ADMIN_SERVICE_URL,
    'signing-service': SIGNING_SERVICE_URL,
  };

  const errors = [];
  const errorThreshold = 2;

  for (const [service, url] of Object.entries(basicHealthChecks)) {
    let count = 0;
    while (count <= errorThreshold) {
      const response = await fetch(url);
      if (response.ok && (response.status === 200 || response.status === 204)) {
        console.log(service, response.status);
        break;
      }

      if (count < errorThreshold && response.status >= 400) {
        continue;
      }

      if (response.status >= 500) {
        errors.push({
          service,
          status: response.status,
        });
      }

      if (response.status >= 400) {
        errors.push({
          service,
          status: response.status,
          message: await response.text(),
        });
      }

      count++;
    }
  }

  return errors;
}
