import test from 'ava';
import sinon from 'sinon';

import createInvalidation, {
  queues,
  DEFAULT_FLUSH_TIMER,
} from '../../../node/aws/create-invalidation';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const TEST_TIMER = 100;

test('works fine with a single call', async t => {
  const distributionId = 'fake-distributionId-1';
  const spy = sinon.spy();
  createInvalidation(distributionId, ['/path1'], DEFAULT_FLUSH_TIMER, spy);

  t.truthy(queues.get(distributionId));
  t.deepEqual(queues.get(distributionId).Items, ['/path1']);

  t.truthy(queues.get(distributionId).timeout);
  t.false(queues.get(distributionId).timeout._destroyed);
  t.false(spy.calledOnce);

  await sleep(DEFAULT_FLUSH_TIMER);

  t.true(!queues.has(distributionId));
  t.true(spy.calledOnce);
  const [
    {
      DistributionId,
      InvalidationBatch: {
        Paths: {Quantity, Items},
      },
    },
  ] = spy.getCall(0).args;
  t.is(DistributionId, distributionId);
  t.is(Quantity, 1);
  t.deepEqual(Items, ['/path1']);
});

test('can adjust the timeout', async t => {
  const distributionId = 'fake-distributionId2';
  const spy = sinon.spy();
  createInvalidation(distributionId, ['/path1'], TEST_TIMER, spy);

  t.truthy(queues.get(distributionId));
  t.deepEqual(queues.get(distributionId).Items, ['/path1']);

  t.truthy(queues.get(distributionId).timeout);
  t.false(queues.get(distributionId).timeout._destroyed);
  t.false(spy.calledOnce);

  await sleep(TEST_TIMER);

  t.true(!queues.has(distributionId));
  t.true(spy.calledOnce);
});

test('batches multiple calls with the same id, and uniq the paths', async t => {
  const distributionId = 'fake-distributionId3';
  const spy = sinon.spy();
  createInvalidation(distributionId, ['/path1'], TEST_TIMER, spy);
  createInvalidation(distributionId, ['/path1'], TEST_TIMER, spy);
  createInvalidation(distributionId, ['/path2'], TEST_TIMER, spy);
  createInvalidation(distributionId, ['/path3'], TEST_TIMER, spy);

  t.truthy(queues.get(distributionId));
  t.deepEqual(queues.get(distributionId).Items, ['/path1', '/path2', '/path3']);

  t.truthy(queues.get(distributionId).timeout);
  t.false(queues.get(distributionId).timeout._destroyed);
  t.false(spy.calledOnce);

  await sleep(TEST_TIMER);

  t.true(!queues.has(distributionId));
  t.true(spy.calledOnce);
  const [
    {
      DistributionId,
      InvalidationBatch: {
        Paths: {Quantity, Items},
      },
    },
  ] = spy.getCall(0).args;
  t.is(DistributionId, distributionId);
  t.is(Quantity, 3);
  t.deepEqual(Items, ['/path1', '/path2', '/path3']);
});

test('doesnt batch multiple calls with the different ids', async t => {
  const distributions = {
    'fake-distributionId4': sinon.spy(),
    'fake-distributionId5': sinon.spy(),
    'fake-distributionId6': sinon.spy(),
  };
  Object.keys(distributions).forEach(id => {
    createInvalidation(id, ['/path1'], TEST_TIMER, distributions[id]);
  });

  Object.keys(distributions).forEach(id => {
    t.truthy(queues.get(id));
    t.deepEqual(queues.get(id).Items, ['/path1']);
    t.truthy(queues.get(id).timeout);
    t.false(queues.get(id).timeout._destroyed);
    t.false(distributions[id].calledOnce);
  });

  await sleep(TEST_TIMER);

  Object.keys(distributions).forEach(id => {
    t.true(!queues.has(id));
    t.true(distributions[id].calledOnce);
    const [
      {
        DistributionId,
        InvalidationBatch: {
          Paths: {Quantity, Items},
        },
      },
    ] = distributions[id].getCall(0).args;
    t.is(DistributionId, id);
    t.is(Quantity, 1);
    t.deepEqual(Items, ['/path1']);
  });
});
