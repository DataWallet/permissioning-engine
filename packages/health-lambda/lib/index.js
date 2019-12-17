import fetch from 'isomorphic-fetch';

import busHealthCheck from './checks/basic-bus-health-check';
import serviceHealthCheck from './checks/basic-service-health-check';
import {slackErrorUrl} from './config';

export default async function handler() {
  const errors = await Promise.all([
    busHealthCheck(),
    serviceHealthCheck(),
  ]).then(errs => errs.reduce((acc, val) => acc.concat(val), []));

  errors.length &&
    (await fetch(slackErrorUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: 'health-lambda',
        text: `${
          errors.length === 1 ? `${errors.length} errors` : '1 error'
        } occurred, these require immediate attention:

${errors
  .map(e => {
    if (e.service) {
      return `- ${e.service} ${e.status} ${e.message ? e.message : ''}`;
    }
    return `- ${e.message}`;
  })
  .join('\n')}`,
      }),
    }));
}
