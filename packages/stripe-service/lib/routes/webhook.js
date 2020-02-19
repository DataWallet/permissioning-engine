import {Router} from 'express';
// import {send} from '@datawallet/bus-stop';
import {isProduction} from '@datawallet/constants/environment';
// import {UpdateSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {stripe} from '../config';
import StripeCustomer from '../models/stripe-customer';
import Plan from '../models/plan';
import Subscription from '../models/subscription';
import Company from '../models/company';

const router = Router();

const {STRIPE_WEBHOOK_SECRET} = process.env;

if (isProduction && !STRIPE_WEBHOOK_SECRET) {
  throw new Error('STRIPE_WEBHOOK_SECRET must be set');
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
    event = stripe.webhooks.constructEvent(
      req.rawBody,
      signature,
      STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    console.error(`Webhook signature verification failed.`, err);
    return res.sendStatus(403);
  }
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
      await Subscription.create(Subscription.fromStripe(dataObject));
      break;
    }
    case 'customer.subscription.updated': {
      // console.log(JSON.stringify(dataObject, null, 2));
      // const parsed = parseSubscriptionEvent(dataObject);
      // await send(UpdateSubscription.serialize(parsed));
      await Subscription.update(Subscription.fromStripe(dataObject));
      break;
    }
    case 'customer.subscription.deleted': {
      await Subscription.del(Subscription.fromStripe(dataObject));
      break;
    }
    // case 'customer.subscription.trial_will_end': {
    //   console.log(JSON.stringify(dataObject, null, 2));
    //   const parsed = parseSubscriptionEvent(dataObject);
    //   await send(
    //     UpdateSubscription.serialize({
    //       ...parsed,
    //       status: 'unpaid', // TODO remove me after demo
    //     }),
    //   );
    //   break;
    // }
    // handler for event type not implemented
    default:
      return res.status(501).end();
  }

  return res.sendStatus(201);
});

export default router;
