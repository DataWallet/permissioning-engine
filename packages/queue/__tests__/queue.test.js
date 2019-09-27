import test from 'ava'

import publish from '@datawallet/queue'

test('trying to publish on an invalid topic throws', t =>
  t.throwsAsync(
    publish('invalid-topic', 'blah'),
    'Invalid topic specified. No one is broadcasting or listening on this topic.'
  )
)
