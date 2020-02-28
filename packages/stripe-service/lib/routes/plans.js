import {Router} from 'express';
import passport from 'passport';
import Plan from '../models/plan';
import {stripe} from '../config';

export async function updatePlanForCustomer({subscriptionId, newPlan}) {
  const {items} = await stripe.subscriptions.retrieve(subscriptionId, {
    expand: ['items'],
  });
  const [subscriptionItem] = items.data;
  await stripe.subscriptions.update(subscriptionId, {
    cancel_at_period_end: false,
    items: [{id: subscriptionItem.id, plan: newPlan.id}],
  });
}

const router = Router();

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const plans = await Plan.getAll();
    res.json(plans);
  },
);

export default router;
