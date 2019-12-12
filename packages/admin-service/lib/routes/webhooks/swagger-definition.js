import {parse} from 'url';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';

const {hostname} = parse(ADMIN_SERVICE_URL);

module.exports = {
  info: {
    title: 'Datawallet Admin Documentation', // Title (required)
    version: '1.0.0',
    description: 'API documentation for custom HTTP webhooks',
    contact: {
      name: 'API Support',
      url: 'http://www.example.com/support',
      email: 'support@datawallet.com',
    },
  },
  schemes: ['https'],
  host: hostname,
  basePath: '/webhooks/custom',
};
