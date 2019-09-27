import {SQS} from 'aws-sdk'

import config from './config'

export const TOPICS = {
  PING: 'PING',
  PONG: 'PONG',
};

const sqs = new SQS(config.sqs)
export default async function publish(topic, message) {
  if (!TOPICS[topic]) {
    return Promise.reject(
      new Error('Invalid topic specified. No one is broadcasting or listening on this topic.')
    )
  }
  return sqs.sendMessage({
    MessageBody: JSON.stringify(message),
    QueueUrl: config.queueUrl
  }).promise()
}
