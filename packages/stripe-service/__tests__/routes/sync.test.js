import test from 'ava';
import sinon from 'sinon';

import * as query from '@datawallet/common/node/postgres/query';
import * as syncUtils from '../../lib/routes/sync/utils';
import {sync} from '../../lib/routes/sync';
import Customer from '../../lib/models/stripe-customer';
import Subscription from '../../lib/models/subscription';
import Company from '../../lib/models/company';
import Source from '../../lib/models/source';
import PaymentMethod from '../../lib/models/payment-method';
import Plan from '../../lib/models/plan';

test('sync', async t => {
  sinon.stub(query, 'withTransaction').callsArgWith(0, x => Promise.resolve(x));

  const plan = {
    id: 'plan_id',
    amount: 123,
    amountDecimal: 123,
    interval: 'interval',
    intervalCount: 'intervalCount',
    nickname: 'nickname',
    createdAt: 'created_at',
    metadata: {},
  };
  const plans = [plan];
  const getPlans = sinon
    .stub(syncUtils, 'getPlans')
    .returns(Promise.resolve(plans));
  const planCreate = sinon.stub(Plan, 'create').returns(Promise.resolve(plan));

  const customer = {
    id: 'customer_id',
    createdAt: 'created_at',
    metadata: {datawallet_company_id: 'datawallet_company_id'},
  };
  const customers = [customer];
  const getCustomers = sinon
    .stub(syncUtils, 'getCustomers')
    .returns(Promise.resolve(customers));
  const customerCreate = sinon
    .stub(Customer, 'create')
    .returns(Promise.resolve(customer));

  const company = {
    id: 'datawallet_company_id',
    stripeCustomerId: 'customer_id',
  };
  const companyCreate = sinon
    .stub(Company, 'create')
    .returns(Promise.resolve(company));

  const subscription = {
    id: 'subscription_id',
    stripeCustomerId: 'customer_id',
    planId: 'plan_id',
    status: 'status',
    trialEnd: 123,
    startDate: 123,
    latestInvoiceId: 'invoice_id',
    createdAt: 'created_at',
    metadata: {},
  };
  const subscriptions = [subscription];
  const getSubscriptions = sinon
    .stub(syncUtils, 'getSubscriptions')
    .returns(Promise.resolve(subscriptions));
  const subscriptionCreate = sinon
    .stub(Subscription, 'create')
    .returns(Promise.resolve(subscription));

  const paymentMethod = {
    id: 'paymentMethod_id',
    stripeCustomerId: 'customer_id',
    billingDetails: 'billing details',
    type: 'card',
    card: 'card',
    ideal: undefined,
    sepaDebit: undefined,
    createdAt: 'created_at',
    metadata: {},
  };
  const paymentMethods = [paymentMethod];
  const getPaymentMethods = sinon
    .stub(syncUtils, 'getPaymentMethods')
    .returns(Promise.resolve(paymentMethods));
  const paymentMethodCreate = sinon
    .stub(PaymentMethod, 'create')
    .returns(Promise.resolve(paymentMethod));

  const source = {
    id: 'source_id',
    stripeCustomerId: 'customer_id',
    bankName: 'bank',
    currency: 'funny money',
    last4: '1234',
    routingNumber: 'routing_number',
    status: 'status',
    paymentPending: false,
    metadata: {},
  };
  const sources = [source];
  const getSources = sinon
    .stub(syncUtils, 'getSources')
    .returns(Promise.resolve(sources));
  const sourceCreate = sinon
    .stub(Source, 'create')
    .returns(Promise.resolve(source));

  await sync();

  t.true(getPlans.called);

  const planCreateCall = planCreate.getCall(0);
  t.deepEqual(plan, planCreateCall.args[0]);

  const customerCreateCall = customerCreate.getCall(0);
  t.deepEqual(customer, customerCreateCall.args[0]);

  const companyCreateCall = companyCreate.getCall(0);
  t.deepEqual(company, companyCreateCall.args[0]);

  const subscriptionCreateCall = subscriptionCreate.getCall(0);
  t.deepEqual(subscription, subscriptionCreateCall.args[0]);

  const paymentMethodCreateCall = paymentMethodCreate.getCall(0);
  t.deepEqual(paymentMethod, paymentMethodCreateCall.args[0]);

  const sourceCreateCall = sourceCreate.getCall(0);
  t.deepEqual(source, sourceCreateCall.args[0]);
});
