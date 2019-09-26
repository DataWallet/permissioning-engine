import {SQS} from 'aws-sdk'

import config from './config'

export const TOPICS = {
  ECHO: 'ECHO',
};

const sqs = new SQS(config.sqs)
export default async function publish(topic, message) {
  if (!TOPICS[topic]) {
    throw new Error('Invalid topic specified. No one is broadcasting or listening on this topic.')
  }
  return sqs.sendMessage({
    MessageBody: JSON.stringify(message),
    QueueUrl: config.sqs.endpoint + '/queue/' + config.sqs.QueueName
  }).promise()
}
