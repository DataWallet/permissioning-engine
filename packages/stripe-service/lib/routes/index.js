import {Router} from 'express';
import {send} from '@datawallet/bus-stop';
import {isProduction} from '@datawallet/constants/environment';
import {UpdateSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {stripe} from '../config';

const router = Router();

const {STRIPE_WEBHOOK_SECRET} = process.env;

if (isProduction && !STRIPE_WEBHOOK_SECRET) {
  throw new Error('STRIPE_WEBHOOK_SECRET must be set');
}

const parseSubscriptionEvent = ({
  customer: stripeCustomerId,
  id: stripeSubscriptionId,
  status,
  // trial_end: trialEnd,
}) => ({
  stripeCustomerId,
  status,
  stripeSubscriptionId,
  // trialEnd,
});

router.post('/webhook', async (req, res) => {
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
    case 'customer.subscription.updated': {
      console.log(JSON.stringify(dataObject, null, 2));
      const parsed = parseSubscriptionEvent(dataObject);
      await send(
        UpdateSubscription.serialize({
          ...parsed,
          status: 'unpaid', // TODO remove me after demo
        }),
      );
      break;
    }
    case 'customer.subscription.trial_will_end': {
      console.log(JSON.stringify(dataObject, null, 2));
      const parsed = parseSubscriptionEvent(dataObject);
      await send(
        UpdateSubscription.serialize({
          ...parsed,
          status: 'unpaid', // TODO remove me after demo
        }),
      );
      break;
    }
    // handler for event type not implemented
    default:
      return res.status(501).end();
  }

  return res.sendStatus(200);
});

export default router;
