import {isLive} from '@datawallet/constants/environment';

const queueName = 'tf-routing-queue';

const sqsConfig = isLive
  ? {region: 'eu-central-1'} // taken from environment
  : {
      endpoint: 'http://localhost:9324',
      region: 'elasticmq',
      accessKeyId: 'x',
      secretAccessKey: 'x',
      sslEnabled: false,
    };

export default {
  sqs: {
    ...sqsConfig,
    queueName,
  },

  queueUrl: `${sqsConfig.endpoint}/queue/${queueName}`,
  loadBalancerUrl: process.env.INTERNAL_LOAD_BALANCER || 'http://localhost',
  emptyPollInterval: Number(process.env.EMPTY_POLL_INTERVAL) || 500,
};
