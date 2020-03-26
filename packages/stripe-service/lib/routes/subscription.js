import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import get from 'lodash/get';
import Subscription from '../models/subscription';
import {stripe} from '../config';
import getPaginatedStripeData from '../utils/get-paginated-stripe-data';

async function fetchScheduledSubscriptionChange(customerId) {
  const scheduledSubscriptions = await getPaginatedStripeData(params =>
    stripe.subscriptionSchedules.list({
      customer: customerId,
      scheduled: true,
      ...params,
    }),
  );

  if (scheduledSubscriptions[0]) {
    return scheduledSubscriptions[0];
  }
  return null;
}

async function releaseFutureSubscriptionChanges(customerId) {
  const scheduledSubscription = await fetchScheduledSubscriptionChange(
    customerId,
  );
  if (scheduledSubscription) {
    const {id} = scheduledSubscription;
    await stripe.subscriptionSchedules.release(id);
  }
}

const router = Router();

router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const {companyId} = req.user;
    const subscription = await Subscription.findByCompanyId({companyId});
    const scheduledSubscription = await fetchScheduledSubscriptionChange(
      subscription.stripeCustomerId,
    );
    let scheduled;
    if (scheduledSubscription) {
      const {
        id,
        phases,
        created: createdAt,
        start_date: startDate,
        end_date: currentPeriodEnd,
      } = scheduledSubscription;

      scheduled = {
        id,
        planId: get(phases, [0, 'plans', 0, 'plan']),
        startDate,
        createdAt,
        cancelAtPeriodEnd: false,
        currentPeriodEnd,
        canceledAt: null,
      };
    }

    res.json({
      active: subscription,
      scheduled,
    });
  })
  .delete('/', async (req, res) => {
    const {companyId} = req.user;
    const subscription = await Subscription.findByCompanyId({companyId});

    await Promise.all([
      releaseFutureSubscriptionChanges(subscription.stripeCustomerId),
      stripe.subscriptions.update(subscription.id, {
        cancel_at_period_end: true,
      }),
      Subscription.update({
        ...subscription,
        cancelAtPeriodEnd: true,
        canceledAt: new Date(),
      }),
    ]);

    res.sendStatus(204);
  })
  .post('/', async (req, res) => {
    const {companyId} = req.user;
    const subscription = await Subscription.findByCompanyId({companyId});

    await Promise.all([
      releaseFutureSubscriptionChanges(subscription.stripeCustomerId),
      stripe.subscriptions.update(subscription.id, {
        cancel_at: null,
        cancel_at_period_end: false,
      }),
      Subscription.update({
        ...subscription,
        cancelAtPeriodEnd: false,
        canceledAt: new Date(),
      }),
    ]);

    res.sendStatus(204);
  });

export default router;
