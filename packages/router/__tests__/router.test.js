import test from 'ava'

import publish, {TOPICS} from '@datawallet/queue'


let lastResponse = null
const fetch = (url, opts) => {
  lastResponse = {url, opts}
}

test.before(() => {
  const router = require('../lib/app').default
  router(fetch)
})

test('basic routing', async t => {
  const payload = { topic: TOPICS.ECHO, payload: 'hello' }
  await publish(TOPICS.ECHO, payload)

  await new Promise(resolve => setTimeout(resolve, 2000))

  t.is(lastResponse.url, 'http://localhost/test-server/handle')
  t.deepEqual(JSON.parse(lastResponse.opts.body), payload)
})

test.skip('messages get routed to all interested parties', async t => {

})

test.skip('messages are load balanced between multiple instances of one service', t => {})

// import {SQS} from 'aws-sdk'

// import config from '../lib/config'

// (async function main () {
//   const sqs = new SQS(config)
//   const QueueUrl = config.endpoint +'/queue/'+ config.QueueName
//   console.log(QueueUrl)
//   const result = await sqs.sendMessage({
//     QueueUrl, MessageBody: 'hello'
//   }).promise()
//   console.log(result)
// })()