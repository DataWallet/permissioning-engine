import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import * as bus from '@datawallet/bus-stop';
import {NewCompanyVerified} from '@datawallet/bus-stop/lib/messages/company';
import handleNewCompanyVerified from '../../lib/handlers/new-company-verified';
import {stripe, planIds} from '../../lib/config';
import {NewSubscription} from '@datawallet/bus-stop/lib/messages/subscription';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log, info: () => {}};

  const customersCreate = sinon
    .stub(stripe.customers, 'create')
    .returns(Promise.resolve({id: 'customerId'}));

  const subscriptionsCreate = sinon
    .stub(stripe.subscriptions, 'create')
    .returns(Promise.resolve({id: 'subscriptionId'}));

  const send = sinon.stub(bus, 'send').returns(Promise.resolve());

  const body = jsf.generate(NewCompanyVerified.schema);

  await handleNewCompanyVerified({body}, {accept, reject}, {log});

  const customersCreateCall = customersCreate.getCall(0);
  t.deepEqual(
    {
      email: body.email,
      name: body.companyName,
      description: body.companyName,
      metadata: {
        datawallet_company_id: body.id,
        organization_owner: `${body.userName} <${body.email}>`,
      },
    },
    customersCreateCall.args[0],
  );

  const subscriptionsCreateCall = subscriptionsCreate.getCall(0);
  t.deepEqual(
    {
      customer: 'customerId',
      items: [{plan: planIds.tierOne}],
      trial_from_plan: true,
    },
    subscriptionsCreateCall.args[0],
  );

  const sendCall = send.getCall(0);
  t.deepEqual(
    NewSubscription.serialize({
      company: body.id,
      planId: planIds.tierOne,
      stripeSubscriptionId: 'subscriptionId',
      stripeCustomerId: 'customerId',
      status: 'trialing',
    }),
    sendCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleNewCompanyVerified(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
