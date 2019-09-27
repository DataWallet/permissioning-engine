import test from 'ava'
import {SQS} from 'aws-sdk'

import publish, {TOPICS} from '@datawallet/queue'
import config from '@datawallet/queue/config'


let responses = []
const fetch = (url, opts) => {
  responses.push({url, opts})
  return Promise.resolve()
}

// run tests serially so we don't interfere with other stuff

test.before(() => {
  const router = require('../lib/app').default
  router(fetch, {
    [TOPICS.PING]: ['test-server-one'],
    [TOPICS.PONG]: ['test-server-one', 'test-server-two']
  })
})

test.beforeEach(async () => {
  const sqs = new SQS(config.sqs)
  await sqs.purgeQueue({ QueueUrl: config.queueUrl }).promise()

  responses = []
})

test.serial('basic routing', async t => {
  const payload = { topic: TOPICS.PING, payload: 'hello' }
  await publish(TOPICS.PING, payload)

  await new Promise(resolve => setTimeout(resolve, 2000))

  t.is(responses.length, 1)
  t.is(responses[0].url, `${config.loadBalancerUrl}/test-server-one/handle`)
  t.deepEqual(JSON.parse(responses[0].opts.body), payload)
})

test.serial('messages get routed to all interested parties', async t => {
  const payload = { topic: TOPICS.PONG, payload: 'hello' }
  await publish(TOPICS.PONG, payload)

  await new Promise(resolve => setTimeout(resolve, 2000))

  t.is(responses.length, 2)
  t.is(responses[0].url, `${config.loadBalancerUrl}/test-server-one/handle`)
  t.is(responses[0].url, `${config.loadBalancerUrl}/test-server-one/handle`)
  t.is(responses[1].url, `${config.loadBalancerUrl}/test-server-two/handle`)
  t.is(responses[1].url, `${config.loadBalancerUrl}/test-server-two/handle`)
  t.deepEqual(JSON.parse(responses[0].opts.body), payload)
  t.deepEqual(JSON.parse(responses[1].opts.body), payload)
})


// we get this for free and it's kind of hard to test
test.skip('messages are load balanced between multiple instances of one service', t => {})
test.skip ('router discards invalid messages', async t => {})
