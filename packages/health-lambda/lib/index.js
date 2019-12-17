import busHealthCheck from './checks/basic-bus-health-check';
import serviceHealthCheck from './checks/basic-service-health-check';

export default async function handler() {
  const errors = await Promise.all([
    busHealthCheck(),
    serviceHealthCheck(),
  ]).then(errs => errs.reduce((acc, val) => acc.concat(val), []));

  console.log(errors);
}

handler();
