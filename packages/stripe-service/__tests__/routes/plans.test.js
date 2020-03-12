import test from 'ava';
import sinon from 'sinon';

import {stripe} from '../../lib/config';
import * as routes from '../../lib/routes/plans';
import Plan from '../../lib/models/plan';
import Subscription from '../../lib/models/subscription';

test.afterEach.always(_ => {
  sinon.restore();
});

test.serial('updatePlanForCustomer w/ payment method', async t => {
  const subscriptionId = 'sub';
  const subscriptionItem = {id: subscriptionId};

  const retrieve = sinon
    .stub(stripe.subscriptions, 'retrieve')
    .resolves({items: {data: [subscriptionItem]}});

  const update = sinon.stub(stripe.subscriptions, 'update');

  const oldPlanId = 'old';
  const newPlan = {id: 'new'};
  const paymentMethod = {id: 'pay'};

  await routes.updatePlanForCustomer({
    subscriptionId,
    oldPlanId,
    newPlan,
    paymentMethod,
  });

  t.true(retrieve.called);
  t.true(update.called);
  t.deepEqual(update.getCall(0).args[0], subscriptionId);
  t.deepEqual(update.getCall(0).args[1], {
    cancel_at_period_end: false,
    trial_end: 'now',
    items: [{id: subscriptionId, plan: newPlan.id}],
    default_payment_method: paymentMethod.id,
  });
});

test.serial(
  'updatePlanForCustomer w/ payment method and same plan',
  async t => {
    const subscriptionId = 'sub';
    const subscriptionItem = {id: subscriptionId};

    const retrieve = sinon
      .stub(stripe.subscriptions, 'retrieve')
      .resolves({items: {data: [subscriptionItem]}});

    const update = sinon.stub(stripe.subscriptions, 'update');

    const oldPlanId = 'new';
    const newPlan = {id: oldPlanId};
    const paymentMethod = {id: 'pay'};

    await routes.updatePlanForCustomer({
      subscriptionId,
      oldPlanId,
      newPlan,
      paymentMethod,
    });

    t.true(retrieve.called);
    t.true(update.called);
    t.deepEqual(update.getCall(0).args[0], subscriptionId);
    t.deepEqual(update.getCall(0).args[1], {
      cancel_at_period_end: false,
      trial_end: 'now',
      default_payment_method: paymentMethod.id,
    });
  },
);

test.serial('post missing params', async t => {
  const companyId = 'company_id';
  const json = sinon.stub().callsFake(JSON.stringify);
  const status = sinon.stub().returns({json});

  await routes.post({user: {companyId}, body: {}}, {status});

  t.true(status.called);
  t.deepEqual(status.callCount, 1);
  t.deepEqual(status.getCall(0).args[0], 403);
});

test.serial('post same plan', async t => {
  const companyId = 'company_id';
  const json = sinon.stub().callsFake(JSON.stringify);
  const status = sinon.stub().returns({json});

  const plan = {id: 'plan'};

  sinon.stub(Plan, 'getOne').resolves(plan);
  sinon
    .stub(Subscription, 'findByCompanyId')
    .resolves({id: 'subscription', planId: 'plan'});

  await routes.post({user: {companyId}, body: {plan}}, {status});

  t.true(status.called);
  t.deepEqual(status.callCount, 1);
  t.deepEqual(status.getCall(0).args[0], 403);
});
