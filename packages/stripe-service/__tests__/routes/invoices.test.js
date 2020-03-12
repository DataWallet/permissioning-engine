import test from 'ava';
import sinon from 'sinon';

import {payLatestInvoice} from '../../lib/routes/invoices';
import Subscription from '../../lib/models/subscription';
import {stripe} from '../../lib/config';

test.afterEach.always(_ => {
  sinon.restore();
});

test.serial('payLatestInvoice unpaid w/ payment method', async t => {
  const invoiceId = 'latest_invoice_id';
  const subscription = {latestInvoiceId: invoiceId};

  const findByStripeCustomerId = sinon
    .stub(Subscription, 'findByStripeCustomerId')
    .returns(Promise.resolve(subscription));

  const paymentMethod = {
    id: 'payment_method_id',
  };

  const retrieve = sinon.stub(stripe.invoices, 'retrieve').returns(
    Promise.resolve({
      id: invoiceId,
    }),
  );

  const pay = sinon.stub(stripe.invoices, 'pay').returns(Promise.resolve());

  const stripeCustomerId = 'customer_id';

  await payLatestInvoice({
    stripeCustomerId,
    paymentMethod,
  });

  t.true(findByStripeCustomerId.called);
  t.true(retrieve.called);
  t.true(pay.called);

  const payCall = pay.getCall(0);
  t.deepEqual(payCall.args[0], invoiceId);
  t.deepEqual(payCall.args[1], {payment_method: paymentMethod.id});
});

test.serial('payLatestInvoice paid w/ payment method', async t => {
  const invoiceId = 'latest_invoice_id';
  const subscription = {latestInvoiceId: invoiceId};

  const findByStripeCustomerId = sinon
    .stub(Subscription, 'findByStripeCustomerId')
    .returns(Promise.resolve(subscription));

  const paymentMethod = {
    id: 'payment_method_id',
  };

  const retrieve = sinon.stub(stripe.invoices, 'retrieve').returns(
    Promise.resolve({
      id: invoiceId,
      paid: true,
    }),
  );

  const pay = sinon.stub(stripe.invoices, 'pay').returns(Promise.resolve());

  const stripeCustomerId = 'customer_id';

  await payLatestInvoice({
    stripeCustomerId,
    paymentMethod,
  });

  t.true(findByStripeCustomerId.called);
  t.true(retrieve.called);
  t.false(pay.called);
});

test.serial('payLatestInvoice unpaid w/ source', async t => {
  const invoiceId = 'latest_invoice_id';
  const subscription = {latestInvoiceId: invoiceId};

  const findByStripeCustomerId = sinon
    .stub(Subscription, 'findByStripeCustomerId')
    .returns(Promise.resolve(subscription));

  const source = {
    id: 'source_id',
  };

  const retrieve = sinon.stub(stripe.invoices, 'retrieve').returns(
    Promise.resolve({
      id: invoiceId,
    }),
  );

  const pay = sinon.stub(stripe.invoices, 'pay').returns(Promise.resolve());

  const stripeCustomerId = 'customer_id';

  await payLatestInvoice({
    stripeCustomerId,
    source,
  });

  t.true(findByStripeCustomerId.called);
  t.true(retrieve.called);
  t.true(pay.called);

  const payCall = pay.getCall(0);
  t.deepEqual(payCall.args[0], invoiceId);
  t.deepEqual(payCall.args[1], {source: source.id});
});

test.serial('payLatestInvoice paid w/ source', async t => {
  const invoiceId = 'latest_invoice_id';
  const subscription = {latestInvoiceId: invoiceId};

  const findByStripeCustomerId = sinon
    .stub(Subscription, 'findByStripeCustomerId')
    .returns(Promise.resolve(subscription));

  const source = {
    id: 'source_id',
  };

  const retrieve = sinon.stub(stripe.invoices, 'retrieve').returns(
    Promise.resolve({
      id: invoiceId,
      paid: true,
    }),
  );

  const pay = sinon.stub(stripe.invoices, 'pay').returns(Promise.resolve());

  const stripeCustomerId = 'customer_id';

  await payLatestInvoice({
    stripeCustomerId,
    source,
  });

  t.true(findByStripeCustomerId.called);
  t.true(retrieve.called);
  t.false(pay.called);
});
