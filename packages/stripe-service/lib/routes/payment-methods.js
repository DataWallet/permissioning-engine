import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import {withTransaction} from '@datawallet/common/node/postgres/query';
import Company from '../models/company';
import {stripe} from '../config';
import Subscription from '../models/subscription';
import PaymentMethod from '../models/payment-method';
import Plan from '../models/plan';
import {payLatestInvoice} from './invoices';
import {updatePlanForCustomer} from './plans';
import getPaginatedStripeData from '../utils/get-paginated-stripe-data';

async function attachPaymentMethod({stripeCustomerId, paymentMethodId}) {
  const paymentMethods = await PaymentMethod.findByStripeCustomerId({
    stripeCustomerId,
  });
  const alreadyAttached = paymentMethods.find(({id}) => id === paymentMethodId);

  if (alreadyAttached) {
    return alreadyAttached;
  }
  return stripe.paymentMethods.attach(paymentMethodId, {
    customer: stripeCustomerId,
  });
}

async function fetchPaymentMethods({stripeCustomerId}) {
  const paymentMethods = await getPaginatedStripeData(params =>
    stripe.paymentMethods.list({
      customer: stripeCustomerId,
      type: 'card',
      ...params,
    }),
  );
  return paymentMethods.map(PaymentMethod.fromStripe);
}

function getOrFetchPaymentMethods({companyId}) {
  return withTransaction(async tx => {
    const company = await Company.findById(companyId, tx);
    if (!company) {
      return [];
    }
    const {stripeCustomerId} = company;
    const fromDb = await PaymentMethod.findByStripeCustomerId({
      stripeCustomerId,
    });
    if (fromDb.length > 0) {
      return fromDb;
    }

    const fromStripe = await fetchPaymentMethods({stripeCustomerId});
    return Promise.all(
      fromStripe.map(paymentMethod => PaymentMethod.create(paymentMethod, tx)),
    );
  });
}

export async function detachAllPaymentMethods({
  stripeCustomerId,
  paymentMethodIdsToKeep = [],
}) {
  const allPaymentMethods = await PaymentMethod.findByStripeCustomerId({
    stripeCustomerId,
  });
  const paymentMethodsToDetach = allPaymentMethods.filter(
    ({id}) => !paymentMethodIdsToKeep.includes(id),
  );
  if (paymentMethodsToDetach.length) {
    await Promise.all(
      paymentMethodsToDetach.map(({id}) => stripe.paymentMethods.detach(id)),
    );
  }
}

const router = Router();

router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const {companyId} = req.user;
    const paymentMethods = await getOrFetchPaymentMethods({companyId});
    res.json(paymentMethods);
  })
  .post(
    '/',

    async (req, res) => {
      const {companyId} = req.user;
      const {id, plan: selectedPlan} = req.body;
      if (!id) {
        res.status(403).json({
          status: 403,
          error: "Stripe's Payment Method Id is missing",
        });
        return;
      }

      if (!selectedPlan || !selectedPlan.id) {
        res.status(403).json({
          status: 403,
          error: 'Plan id is missing',
        });
        return;
      }

      const [
        plan,
        {id: subscriptionId, stripeCustomerId, planId: oldPlanId},
      ] = await Promise.all([
        Plan.getOne(selectedPlan.id),
        Subscription.findByCompanyId({companyId}),
      ]);

      try {
        const paymentMethod = await attachPaymentMethod({
          stripeCustomerId,
          paymentMethodId: id,
        });
        await payLatestInvoice({stripeCustomerId, paymentMethod});
        await updatePlanForCustomer({
          subscriptionId,
          oldPlanId,
          newPlan: plan,
          paymentMethod,
        });

        res.sendStatus(204);
      } catch (e) {
        console.error(e);
        res.status(500).json({
          status: 500,
          error: 'Something went wrong, you were not charged.',
        });
      }
    },
  );

export default router;
