import {SQS} from 'aws-sdk';
import isomorphicFetch from 'isomorphic-fetch';

import config from '@datawallet/queue/config';
// import {TOPICS} from '@datawallet/queue'

// mapping of topics to the services that are interested in them, e.g.
// {
//   '[TOPICS.PING]': ['/auth', '/emails']
// }
const interestedParties = {};

async function handleSqsMessage(sqsMessage, sqs, fetch, parties) {
  if (!sqsMessage.Messages) {
    return new Promise(resolve =>
      setTimeout(resolve, config.emptyPollInterval),
    );
  }

  await Promise.all(
    sqsMessage.Messages.map(m => {
      const {topic} = JSON.parse(m.Body);
      return Promise.all(
        parties[topic].map(path =>
          fetch(`${config.loadBalancerUrl}/${path}/handle`, {
            method: 'post',
            headers: {
              'Content-Type': 'application/json',
            },
            body: Buffer.from(m.Body),
          }),
        ),
      );
    }),
  );

  return Promise.all(
    sqsMessage.Messages.map(m =>
      sqs.deleteMessage({ReceiptHandle: m.ReceiptHandle}).promise(),
    ),
  );
}

/* eslint-disable */
export default async function router(
  fetch = isomorphicFetch,
  parties = interestedParties,
) {
  const sqs = new SQS(config.sqs);
  while (true) {
    const msg = await sqs
      .receiveMessage({
        QueueUrl: config.queueUrl,
      })
      .promise()
      .catch(e => console.log('eeee', e));
    await handleSqsMessage(msg, sqs, fetch, parties).catch(e =>
      console.log('unable to handle message', e),
    );
  }
}
/* eslint-enable */
