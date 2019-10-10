import {parse} from 'url';
import {isLive} from '@datawallet/constants/environment';

let attempt = 0;
function getConfiguration() {
  if (!isLive) {
    return {
      host: process.env.ACTIVE_MQ_HOST || 'localhost',
      port: +process.env.ACTIVE_MQ_PORT || 5672,
      username: process.env.ACTIVE_MQ_USERNAME || 'admin',
      password: process.env.ACTIVE_MQ_PASSWORD || 'admin',
    };
  }

  // need to provide a `connection_details` property that just has `host`,
  // `port` and `transport` for it to work with AmazonMQ.
  // https://github.com/amqp/rhea/issues/182
  return {
    connection_details: () => {
      const endpoints = process.env.ACTIVE_MQ_FAILOVER_URLS.split(',');
      const endpoint = endpoints[attempt % endpoints.length];
      attempt += 1;
      const {hostname, port} = parse(endpoint);

      return {
        host: hostname,
        port: +port,
        transport: 'tls',
      };
    },
    reconnect_limit: 5,
    initial_reconnect_delay: 1000,
    username: process.env.ACTIVE_MQ_USERNAME,
    password: process.env.ACTIVE_MQ_PASSWORD,
  };
}

export default getConfiguration();
