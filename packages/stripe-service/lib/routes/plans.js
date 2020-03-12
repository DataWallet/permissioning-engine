import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import Plan from '../models/plan';
import {stripe} from '../config';
import Subscription from '../models/subscription';

export async function updatePlanForCustomer({
  subscriptionId,
  oldPlanId,
  newPlan,
  source,
  paymentMethod,
}) {
  const {items} = await stripe.subscriptions.retrieve(subscriptionId, {
    expand: ['items'],
  });
  const [subscriptionItem] = items.data;
  await stripe.subscriptions.update(subscriptionId, {
    cancel_at_period_end: false,
    trial_end: 'now',
    ...(oldPlanId !== newPlan.id
      ? {items: [{id: subscriptionItem.id, plan: newPlan.id}]}
      : {}),
    ...(source
      ? {default_source: source.id}
      : {default_payment_method: paymentMethod.id}),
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
