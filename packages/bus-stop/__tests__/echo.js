import {parse} from 'url';
import {receiver, send, getConnection} from '../lib/index';
import TOPICS from '../lib/topics';

const failoverString =
  // 'amqp+ssl://b-1d7c44f3-8ab8-4b5e-bf58-fac59b4bee37-1.mq.eu-central-1.amazonaws.com:5671,amqp+ssl://b-1d7c44f3-8ab8-4b5e-bf58-fac59b4bee37-2.mq.eu-central-1.amazonaws.com:5671';
  'http://localhost:3000,http://localhost:3001';

const endpoints = failoverString.split(',');

let attempt = 0;
function getConnectionDetails() {
  const endpoint = endpoints[attempt % endpoints.length];
  attempt++;
  const a = parse(endpoint);
  const {hostname, port} = a;

  const b = {
    host: hostname,
    port: +port,
    scheme: 'amqps',
    username: 'datawallet',
    password: '',
  };
  return b;
}

const config = {
  // connection_details: getConnectionDetails,
  ...getConnectionDetails(),
};
console.log(config);
(async function main() {
  const receiverConnection = await getConnection(getConnectionDetails());

  receiver({
    serviceName: 'test-echo-service',
    config,
    handlers: {
      [TOPICS.ECHO]: (msg, {accept}) => {
        console.log(msg.body);
        accept();
      },
    },
    connection: receiverConnection,
  });

  await new Promise(resolve => setTimeout(resolve, 1000));

  const senderConnection = await getConnection();
  await send({
    topic: TOPICS.ECHO,
    body: 'hello',
    config,
    connection: senderConnection,
  }).then(x => process.exit(0));
})();
