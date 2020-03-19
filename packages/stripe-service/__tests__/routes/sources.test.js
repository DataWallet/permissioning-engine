import test from 'ava';
import sinon from 'sinon';

import {stripe, plaid} from '../../lib/config';
import {deleteAllSources, post} from '../../lib/routes/sources';
import * as utils from '../../lib/routes/sources/utils';
import * as invoices from '../../lib/routes/invoices';
import * as plans from '../../lib/routes/plans';
import Source from '../../lib/models/source';
import Plan from '../../lib/models/plan';
import Subscription from '../../lib/models/subscription';

test('createSourceIfNeededFromPublicToken', async t => {
  const publicToken = 'public_token';
  const accountId = 'account_id';
  const stripeCustomerId = 'customer_id';
  const accessToken = 'access_token';
  const sourceFromToken = 'source_from_token';
  const source = 'source';

  const exchangePublicToken = sinon
    .stub(plaid, 'exchangePublicToken')
    .resolves({access_token: accessToken});

  const createStripeToken = sinon
    .stub(plaid, 'createStripeToken')
    .resolves({stripe_bank_account_token: sourceFromToken});

  const createSource = sinon
    .stub(stripe.customers, 'createSource')
    .resolves(source);

  const result = await utils.createSourceIfNeededFromPublicToken({
    publicToken,
    accountId,
    stripeCustomerId,
  });

  t.deepEqual(result, source);

  t.true(exchangePublicToken.called);
  t.deepEqual(exchangePublicToken.getCall(0).args[0], publicToken);

  t.true(createStripeToken.called);
  const createStripeTokenCall = createStripeToken.getCall(0);
  t.deepEqual(createStripeTokenCall.args[0], accessToken);
  t.deepEqual(createStripeTokenCall.args[1], accountId);

  t.true(createSource.called);
  const createSourceCall = createSource.getCall(0);
  t.deepEqual(createSourceCall.args[0], stripeCustomerId);
  t.deepEqual(createSourceCall.args[1], {source: sourceFromToken});
});

test('deleteAllSources', async t => {
  const stripeCustomerId = 'customer_id';
  const sourceIdsToKeep = ['source_1'];
  const allSources = [{id: 'source_1'}, {id: 'source_2'}];

  const find = sinon
    .stub(Source, 'findByStripeCustomerId')
    .resolves(allSources);

  const deleteSource = sinon.stub(stripe.customers, 'deleteSource').resolves();

  await deleteAllSources({stripeCustomerId, sourceIdsToKeep});

  t.true(find.called);
  t.deepEqual(find.getCall(0).args[0], {stripeCustomerId});

  t.true(deleteSource.called);
  t.deepEqual(deleteSource.callCount, 1);
  t.deepEqual(deleteSource.getCall(0).args[0], stripeCustomerId);
  t.deepEqual(deleteSource.getCall(0).args[1], 'source_2');
});

test('post no public token', async t => {
  const json = sinon.stub();
  const status = sinon.stub().returns({json});

  await post({body: {}, query: {}, user: {companyId: 'company_id'}}, {status});

  t.true(status.called);
  t.deepEqual(status.getCall(0).args[0], 403);

  t.true(json.called);
  t.deepEqual(json.getCall(0).args[0], {
    status: 403,
    error: "Plaid's publicToken is missing",
  });
});

test('post no account id', async t => {
  const json = sinon.stub();
  const status = sinon.stub().returns({json});

  await post(
    {body: {publicToken: 'public'}, query: {}, user: {companyId: 'company_id'}},
    {status},
  );

  t.true(status.called);
  t.deepEqual(status.getCall(0).args[0], 403);

  t.true(json.called);
  t.deepEqual(json.getCall(0).args[0], {
    status: 403,
    error: "Plaid's accountId is missing",
  });
});

test('post no selectedPlan', async t => {
  const json = sinon.stub();
  const status = sinon.stub().returns({json});

  await post(
    {
      body: {publicToken: 'public', accountId: 'account'},
      query: {},
      user: {companyId: 'company_id'},
    },
    {status},
  );

  t.true(status.called);
  t.deepEqual(status.getCall(0).args[0], 403);

  t.true(json.called);
  t.deepEqual(json.getCall(0).args[0], {
    status: 403,
    error: 'Plan id is missing',
  });
});

test('post', async t => {
  const publicToken = 'public';
  const accountId = 'account';
  const companyId = 'company';
  const selectedPlan = {id: 'selected'};

  const sendStatus = sinon.stub();

  const getPlan = sinon.stub(Plan, 'getOne').resolves({id: selectedPlan.id});

  const subscriptionId = 'subscription';
  const stripeCustomerId = 'customer';
  const oldPlanId = 'old_plan';
  const findSubscriptions = sinon
    .stub(Subscription, 'findByCompanyId')
    .resolves({id: subscriptionId, stripeCustomerId, planId: oldPlanId});

  const source = 'source';
  const createSourceIfNeeded = sinon
    .stub(utils, 'createSourceIfNeededFromPublicToken')
    .resolves(source);

  const payLatestInvoice = sinon.stub(invoices, 'payLatestInvoice').resolves();

  const updatePlan = sinon.stub(plans, 'updatePlanForCustomer').resolves();

  await post(
    {
      body: {publicToken, accountId, plan: selectedPlan},
      query: {},
      user: {companyId},
    },
    {sendStatus},
  );

  t.true(sendStatus.called);
  t.deepEqual(sendStatus.getCall(0).args[0], 204);

  t.true(getPlan.called);
  t.deepEqual(getPlan.getCall(0).args[0], selectedPlan.id);

  t.true(findSubscriptions.called);
  t.deepEqual(findSubscriptions.getCall(0).args[0], {companyId});

  t.true(createSourceIfNeeded.called);
  t.deepEqual(createSourceIfNeeded.getCall(0).args[0], {
    publicToken,
    stripeCustomerId,
    accountId,
  });

  t.true(payLatestInvoice.called);
  t.deepEqual(payLatestInvoice.getCall(0).args[0], {stripeCustomerId, source});

  t.true(updatePlan.called);
  t.deepEqual(updatePlan.getCall(0).args[0], {
    subscriptionId,
    oldPlanId,
    newPlan: selectedPlan,
    source,
  });
});
