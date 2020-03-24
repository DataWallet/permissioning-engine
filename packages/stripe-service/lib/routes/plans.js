import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import {isUpgrade} from '@datawallet/constants/ccpa';
import Plan from '../models/plan';
import {stripe} from '../config';
import Subscription from '../models/subscription';

async function releaseScheduledUpdates({customerId}) {
  const {data: existingSchedules} = await stripe.subscriptionSchedules.list({
    customer: customerId,
    scheduled: true,
  });

  if (existingSchedules.length) {
    await Promise.all(
      existingSchedules.map(({id}) => stripe.subscriptionSchedules.release(id)),
    );
  }
}

async function updatePlanAtPeriodEnd({
  customerId,
  subscriptionId,
  newPlanId,
  switchPeriodTs,
  extraPayload,
}) {
  await releaseScheduledUpdates({customerId});
  await Promise.all([
    stripe.subscriptions.update(subscriptionId, {
      ...extraPayload,
      cancel_at_period_end: true,
    }),
    stripe.subscriptionSchedules.create({
      customer: customerId,
      start_date: switchPeriodTs,
      end_behavior: 'release',
      phases: [
        {
          plans: [{plan: newPlanId, quantity: 1}],
        },
      ],
    }),
  ]);
}

export async function updatePlanForCustomer({
  subscriptionId,
  oldPlanId,
  newPlan,
  source,
  paymentMethod,
}) {
  const updatePayload = {};
  if (source) {
    updatePayload.default_source = source.id;
  } else if (paymentMethod) {
    updatePayload.default_payment_method = paymentMethod.id;
  }

  // if the user changes their payment method but not the plan id:
  if (oldPlanId === newPlan.id) {
    await stripe.subscriptions.update(subscriptionId, {
      ...updatePayload,
      trial_end: 'now',
    });
    return;
  }

  // if upgrading plans (Eg: essentials -> pro), update immediately
  if (isUpgrade(oldPlanId, newPlan.id)) {
    const {items} = await stripe.subscriptions.retrieve(subscriptionId, {
      expand: ['items'],
    });
    const [subscriptionItem] = items.data;
    await stripe.subscriptions.update(subscriptionId, {
      ...updatePayload,
      items: [{id: subscriptionItem.id, plan: newPlan.id}],
      trial_end: 'now',
    });
    return;
  }

  // otherwise, schedule the update for the period end to avoid "owing" money
  // to the customer.
  const oldSubscription = await Subscription.findById(subscriptionId);
  const switchPeriodTs =
    oldSubscription.status === 'trialing'
      ? 'now'
      : oldSubscription.currentPeriodEnd.getTime() / 1000;

  await updatePlanAtPeriodEnd({
    customerId: oldSubscription.stripeCustomerId,
    extraPayload: updatePayload,
    subscriptionId,
    newPlanId: newPlan.id,
    switchPeriodTs,
  });
}

export async function post(req, res) {
  const {companyId} = req.user;
  const {plan: selectedPlan} = req.body;

  if (!selectedPlan || !selectedPlan.id) {
    res.status(403).json({
      status: 403,
      error: 'Plan id is missing',
    });
    return;
  }

  const [plan, {id: subscriptionId, planId: oldPlanId}] = await Promise.all([
    Plan.getOne(selectedPlan.id),
    Subscription.findByCompanyId({companyId}),
  ]);

  if (plan.id === oldPlanId) {
    res.status(403).json({
      status: 403,
      error: 'Plan id is same as previous plan id',
    });
    return;
  }
  await updatePlanForCustomer({
    subscriptionId,
    newPlan: plan,
  });

  res.sendStatus(204);
}

const router = Router();

router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const plans = await Plan.getAll();
    res.json(plans);
  })
  .post('/', async (req, res) => post(req, res));

export default router;
