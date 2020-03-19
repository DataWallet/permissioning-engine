import {Router} from 'express';
import fetch from 'node-fetch';
import debug from 'debug';
import {send} from '@datawallet/bus-stop';
import {isDev, isLive} from '@datawallet/constants/environment';
import {UpdateSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {stripe, slackErrorUrl} from '../config';
import StripeCustomer from '../models/stripe-customer';
import Plan from '../models/plan';
import Subscription from '../models/subscription';
import Source from '../models/source';
import PaymentMethod from '../models/payment-method';
import Company from '../models/company';
import {detachAllPaymentMethods} from './payment-methods';
import {deleteAllSources} from './sources';

const logger = debug(`stripe-service:webhook`);

const router = Router();

const {STRIPE_WEBHOOK_SECRET} = process.env;

if (isLive && !STRIPE_WEBHOOK_SECRET) {
  throw new Error('STRIPE_WEBHOOK_SECRET must be set');
}
if (isLive && !slackErrorUrl) {
  throw new Error('SLACK_ERROR_URL must be set');
}

// const parseSubscriptionEvent = ({
//   customer: stripeCustomerId,
//   id: stripeSubscriptionId,
//   latest_invoice: latestInvoice,
//   status,
//   // trial_end: trialEnd,
// }) => ({
//   stripeCustomerId,
//   status,
//   stripeSubscriptionId,
//   latestInvoice,
//   // trialEnd,
// });

router.post('/', async (req, res) => {
  // Check if webhook signing is configured.
  // Retrieve the event by verifying the signature using the raw body and secret.
  let event;
  const signature = req.headers['stripe-signature'];

  try {
    if (isDev) {
      event = JSON.parse(req.rawBody);
    } else {
      event = stripe.webhooks.constructEvent(
        req.rawBody,
        signature,
        STRIPE_WEBHOOK_SECRET,
      );
    }
  } catch (err) {
    logger(`Webhook signature verification failed.`, err);
    return res.sendStatus(401);
  }

  try {
    // Extract the object from the event.
    const dataObject = event.data.object;
    const eventType = event.type;

    switch (eventType) {
      case 'customer.created': {
        await StripeCustomer.create(StripeCustomer.fromStripe(dataObject));
        await Company.create({
          id: dataObject.metadata.datawallet_company_id,
          stripeCustomerId: dataObject.id,
        });
        break;
      }
      case 'customer.updated': {
        await StripeCustomer.update(StripeCustomer.fromStripe(dataObject));
        break;
      }
      case 'customer.deleted': {
        await StripeCustomer.del(StripeCustomer.fromStripe(dataObject));
        break;
      }
      case 'plan.created': {
        await Plan.create(Plan.fromStripe(dataObject));
        break;
      }
      case 'plan.updated': {
        await Plan.update(Plan.fromStripe(dataObject));
        break;
      }
      case 'plan.deleted': {
        await Plan.del(Plan.fromStripe(dataObject));
        break;
      }
      case 'customer.subscription.created': {
        const subscription = await Subscription.create(
          Subscription.fromStripe(dataObject),
        );
        const {id: companyId} = await Company.findByStripeCustomerId(
          subscription.stripeCustomerId,
        );
        await send(
          UpdateSubscription.serialize({
            companyId,
            status: subscription.status,
            stripeCustomerId: subscription.stripeCustomerId,
            planId: subscription.planId,
            createdAt: subscription.createdAt,
            cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
            currentPeriodEnd: subscription.currentPeriodEnd,
            canceledAt: subscription.canceled_at,
          }),
        );
        break;
      }
      case 'customer.subscription.updated': {
        const subscription = await Subscription.update(
          Subscription.fromStripe(dataObject),
        );
        const {id: companyId} = await Company.findByStripeCustomerId(
          subscription.stripeCustomerId,
        );
        await send(
          UpdateSubscription.serialize({
            companyId,
            status: subscription.status,
            stripeCustomerId: subscription.stripeCustomerId,
            planId: subscription.planId,
            createdAt: subscription.createdAt,
            cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
            currentPeriodEnd: subscription.currentPeriodEnd,
            canceledAt: subscription.canceled_at,
          }),
        );
        break;
      }
      case 'customer.subscription.deleted': {
        await Subscription.del(Subscription.fromStripe(dataObject));
        break;
      }
      case 'customer.subscription.trial_will_end': {
        // TODO: send email to user
        // console.log(JSON.stringify(dataObject, null, 2));
        // const parsed = parseSubscriptionEvent(dataObject);
        // await send(
        //   UpdateSubscription.serialize({
        //     ...parsed,
        //     status: 'unpaid', // TODO remove me after demo
        //   }),
        // );
        break;
      }
      case 'customer.source.created': {
        const source = await Source.create(Source.fromStripe(dataObject));
        await Promise.all([
          deleteAllSources({
            stripeCustomerId: source.stripeCustomerId,
            sourceIdsToKeep: [source.id],
          }),
          detachAllPaymentMethods({
            stripeCustomerId: source.stripeCustomerId,
          }),
        ]);
        break;
      }
      case 'customer.source.deleted':
        await Source.del(Source.fromStripe(dataObject));
        break;

      case 'payment_method.attached': {
        const paymentMethod = await PaymentMethod.create(
          PaymentMethod.fromStripe(dataObject),
        );
        await Promise.all([
          deleteAllSources({
            stripeCustomerId: paymentMethod.stripeCustomerId,
          }),
          detachAllPaymentMethods({
            stripeCustomerId: paymentMethod.stripeCustomerId,
            paymentMethodIdsToKeep: [paymentMethod.id],
          }),
        ]);
        break;
      }
      case 'payment_method.detached':
        await PaymentMethod.del(PaymentMethod.fromStripe(dataObject));
        break;

      // handlers for event type not implemented
      case 'invoiceitem.created':
      case 'invoiceitem.updated':
      case 'invoice.created':
      case 'invoice.payment_succeeded':
      case 'invoice.updated':
      case 'invoice.finalized':
      case 'payment_intent.created':
      case 'payment_intent.succeeded':
      case 'charge.succeeded':
      default: {
        // prevent sending a 501 (Not Implemented) because that might cause
        // stripe to stop sending events, and send a 202 (Accepted) instead
        return res.sendStatus(202);
      }
    }

    return res.sendStatus(201);
  } catch (err) {
    if (isLive) {
      await fetch(slackErrorUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: 'stripe-service',
          text: `An error occurred while handling a stripe webhook, this requires _immediate_ attention:
\`\`\`
${err.message}
${err.stack}
\`\`\`
`,
        }),
      });

      logger(`Webhook handling failed.`, err);
    }
    return res.sendStatus(500);
  }
});

export default router;
