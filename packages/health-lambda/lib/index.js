import fetch from 'isomorphic-fetch';

import busHealthCheck from './checks/basic-bus-health-check';
import serviceHealthCheck from './checks/basic-service-health-check';
import userChoiceChangeCheck from './checks/user-choice-change';
import {slackErrorUrl} from './config';

export default async function handler() {
  const errors = await Promise.all([
    busHealthCheck(),
    serviceHealthCheck(),
    userChoiceChangeCheck(),
  ]).then(errs =>
    errs.reduce((acc, val) => acc.concat(val), []).filter(Boolean),
  );

  if (errors.length) {
    await fetch(slackErrorUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: 'health-lambda',
        text: `${
          errors.length === 1
            ? '1 error occurred, this requires'
            : `${errors.length} errors occurred, these require`
        } _immediate_ attention:

${errors.map(e => `• ${e}`).join('\n')}`,
      }),
    });
  }
}
