import {SQS} from 'aws-sdk'
import isomorphicFetch from 'isomorphic-fetch'

import config from '@datawallet/queue/config'
import {TOPICS} from '@datawallet/queue'

const interestedParties = {
  [TOPICS.ECHO]: ['test-server']
}


async function handleMessage(message, sqs, fetch) {
  console.log(
    'handleMessage', message
  )
  if (!message.Messages) {
    return
  }

  await Promise.all(message.Messages.map(m => {
    const { topic }= JSON.parse(m.Body)
    return Promise.all(interestedParties[topic].map(path =>
      fetch(`${config.loadBalancerUrl}/${path}/handle`, {
        headers: {
          'Content-Type': 'application/json'
        },
        body: Buffer.from(m.Body)
      })))
  }))

  return sqs.deleteMessage({ ReceiptHandle: message.Messages[0].ReceiptHandle })
}

export default async function router (fetch = isomorphicFetch) {
  const sqs = new SQS(config.sqs)
  while (true) {
    const msg = await sqs.receiveMessage({
      QueueUrl: config.sqs.endpoint + '/queue/' + config.sqs.QueueName,
    }).promise().catch(e => console.log('eeee',e ))
    await handleMessage(msg, sqs, fetch).catch(e => console.log('unable to handle message', e))
    await new Promise(resolve => setTimeout(resolve, config.emptyPollInterval))
  }
}
