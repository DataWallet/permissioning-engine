import test from 'ava';
import sinon from 'sinon';

import * as query from '@datawallet/common/node/postgres/query';
import {stripe} from '../../lib/config';
import PaymentMethod from '../../lib/models/payment-method';
import * as routes from '../../lib/routes/payment-methods';
import * as attacher from '../../lib/routes/payment-methods/attach';
import * as fetcher from '../../lib/routes/payment-methods/fetch';
import * as invoices from '../../lib/routes/invoices';
import * as plans from '../../lib/routes/plans';
import Company from '../../lib/models/company';
import Plan from '../../lib/models/plan';
import Subscription from '../../lib/models/subscription';

test.afterEach.always(_ => {
  sinon.restore();
});

test.serial('attachPaymentMethod already attached', async t => {
  const paymentMethods = [{id: 'id_1'}, {id: 'id_2'}];

  const findByStripeCustomerId = sinon
    .stub(PaymentMethod, 'findByStripeCustomerId')
    .returns(Promise.resolve(paymentMethods));

  const attach = sinon.stub(stripe.paymentMethods, 'attach');

  const result = await attacher.attachPaymentMethod({
    stripeCustomerId: 'customer_id',
    paymentMethodId: 'id_1',
  });

  t.true(findByStripeCustomerId.called);

  t.deepEqual(findByStripeCustomerId.getCall(0).args[0], {
    stripeCustomerId: 'customer_id',
  });

  t.false(attach.called);

  t.deepEqual(result, paymentMethods[0]);
});

test.serial('attachPaymentMethod new', async t => {
  const paymentMethods = [{id: 'id_2'}];

  const findByStripeCustomerId = sinon
    .stub(PaymentMethod, 'findByStripeCustomerId')
    .returns(Promise.resolve(paymentMethods));

  const paymentMethodId = 'id_1';

  const attach = sinon
    .stub(stripe.paymentMethods, 'attach')
    .returns(Promise.resolve({id: paymentMethodId}));

  const result = await attacher.attachPaymentMethod({
    stripeCustomerId: 'customer_id',
    paymentMethodId: paymentMethodId,
  });

  t.true(findByStripeCustomerId.called);
  t.deepEqual(findByStripeCustomerId.getCall(0).args[0], {
    stripeCustomerId: 'customer_id',
  });

  t.true(attach.called);

  const attachCall = attach.getCall(0);
  t.deepEqual(attachCall.args[0], paymentMethodId);
  t.deepEqual(attachCall.args[1], {
    customer: 'customer_id',
  });

  t.deepEqual(result, {id: paymentMethodId});
});

test.serial('getOrFetchPaymentMethods get', async t => {
  sinon.stub(query, 'withTransaction').callsArgWith(0, x => Promise.resolve(x));

  const companyId = 'company_id';
  const stripeCustomerId = 'stripe_id';

  const findById = sinon
    .stub(Company, 'findById')
    .returns(Promise.resolve({stripeCustomerId}));

  const findByStripeCustomerId = sinon
    .stub(PaymentMethod, 'findByStripeCustomerId')
    .returns(['jeff']);

  const fetchPaymentMethods = sinon.stub(fetcher, 'fetchPaymentMethods');

  const result = await routes.getOrFetchPaymentMethods({companyId});

  t.false(fetchPaymentMethods.called);
  t.true(findById.called);
  t.true(findByStripeCustomerId.called);
  t.deepEqual(result, ['jeff']);
});

test.serial('getOrFetchPaymentMethods fetch', async t => {
  sinon.stub(query, 'withTransaction').callsArgWith(0, x => Promise.resolve(x));

  const companyId = 'company_id';
  const stripeCustomerId = 'stripe_id';

  const findById = sinon
    .stub(Company, 'findById')
    .returns(Promise.resolve({stripeCustomerId}));

  const findByStripeCustomerId = sinon
    .stub(PaymentMethod, 'findByStripeCustomerId')
    .returns([]);

  const fetchPaymentMethods = sinon
    .stub(fetcher, 'fetchPaymentMethods')
    .returns(Promise.resolve(['x']));

  const create = sinon
    .stub(PaymentMethod, 'create')
    .returns(Promise.resolve('jeff'));

  const result = await routes.getOrFetchPaymentMethods({companyId});

  t.true(fetchPaymentMethods.called);
  t.true(findById.called);
  t.true(findByStripeCustomerId.called);
  t.deepEqual(result, ['jeff']);
});

test.serial('detachAllPaymentMethods', async t => {
  const all = [{id: '1'}, {id: '2'}, {id: '3'}];

  const findByStripeCustomerId = sinon
    .stub(PaymentMethod, 'findByStripeCustomerId')
    .returns(Promise.resolve(all));

  const detach = sinon.stub(stripe.paymentMethods, 'detach');

  const stripeCustomerId = 'customer_id';
  const paymentMethodIdsToKeep = ['1'];
  await routes.detachAllPaymentMethods({
    stripeCustomerId,
    paymentMethodIdsToKeep,
  });

  t.true(findByStripeCustomerId.called);
  t.deepEqual(findByStripeCustomerId.getCall(0).args[0], {stripeCustomerId});

  t.true(detach.called);
  t.deepEqual(detach.callCount, 2);
  t.deepEqual(detach.getCall(0).args[0], '2');
  t.deepEqual(detach.getCall(1).args[0], '3');
});

test.serial('post no id', async t => {
  const companyId = 'company_id';
  const json = sinon.stub().callsFake(JSON.stringify);
  const status = sinon.stub().returns({json});

  await routes.postRoute({user: {companyId}, body: {}}, {status});

  t.true(json.called);
  t.true(status.called);

  t.deepEqual(json.callCount, 1);
  t.deepEqual(status.callCount, 1);

  t.deepEqual(status.getCall(0).args[0], 403);
});

test.serial('post no plan', async t => {
  const companyId = 'company_id';
  const json = sinon.stub().callsFake(JSON.stringify);
  const status = sinon.stub().returns({json});

  await routes.postRoute({user: {companyId}, body: {id: 'jeff'}}, {status});

  t.true(json.called);
  t.true(status.called);

  t.deepEqual(json.callCount, 1);
  t.deepEqual(status.callCount, 1);

  t.deepEqual(status.getCall(0).args[0], 403);
});

test.serial('post', async t => {
  const companyId = 'company_id';
  const sendStatus = sinon.stub();

  const selectedPlan = {id: 'new_plan'};
  const getOne = sinon.stub(Plan, 'getOne').resolves(selectedPlan);

  const subscription = {
    id: 'subscription',
    stripeCustomerId: 'customer',
    planId: 'old_plan',
  };
  const findByCompanyId = sinon
    .stub(Subscription, 'findByCompanyId')
    .resolves(subscription);

  const paymentMethod = {id: 'payment_method_id'};
  const attach = sinon
    .stub(attacher, 'attachPaymentMethod')
    .resolves(paymentMethod);

  const payLatestInvoice = sinon.stub(invoices, 'payLatestInvoice').resolves();

  const updatePlanForCustomer = sinon
    .stub(plans, 'updatePlanForCustomer')
    .resolves();

  await routes.postRoute(
    {user: {companyId}, body: {id: paymentMethod.id, plan: selectedPlan}},
    {sendStatus},
  );

  t.true(sendStatus.called);
  t.deepEqual(sendStatus.callCount, 1);
  t.deepEqual(sendStatus.getCall(0).args[0], 204);

  t.true(getOne.called);
  t.deepEqual(getOne.getCall(0).args[0], selectedPlan.id);

  t.true(findByCompanyId.called);
  t.deepEqual(findByCompanyId.getCall(0).args[0], {companyId});

  t.true(attach.called);
  t.deepEqual(attach.getCall(0).args[0], {
    stripeCustomerId: subscription.stripeCustomerId,
    paymentMethodId: paymentMethod.id,
  });

  t.true(payLatestInvoice.called);
  t.deepEqual(payLatestInvoice.getCall(0).args[0], {
    stripeCustomerId: subscription.stripeCustomerId,
    paymentMethod,
  });

  t.true(updatePlanForCustomer.called);
  t.deepEqual(updatePlanForCustomer.getCall(0).args[0], {
    subscriptionId: subscription.id,
    oldPlanId: subscription.planId,
    newPlan: selectedPlan,
    paymentMethod,
  });
});
