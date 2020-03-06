import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {NewCompanyVerified} from '@datawallet/bus-stop/lib/messages/company';
import {send} from '@datawallet/bus-stop';
import {NewSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {stripe, planIds} from '../config';

export default async function handleNewCompanyVerified(
  message,
  {accept, reject},
  {log},
) {
  try {
    const report = NewCompanyVerified.validate(message);
    if (report.hasErrors) {
      reject({
        condition: PRECONDITION_FAILED,
        description: report.toString(),
      });
      return;
    }

    accept();

    const {id, email, companyName, userName} = NewCompanyVerified.parse(
      message,
    );

    const customer = await stripe.customers.create({
      email,
      name: companyName,
      description: companyName,
      metadata: {
        datawallet_company_id: id,
        organization_owner: `${userName} <${email}>`,
      },
    });

    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{plan: planIds.tierOne}],
      trial_from_plan: true,
    });

    log.info(JSON.stringify(subscription, null, 2));

    await send(
      NewSubscription.serialize({
        companyId: id,
        planId: planIds.tierOne,
        stripeSubscriptionId: subscription.id,
        stripeCustomerId: customer.id,
        status: 'trialing',
      }),
    );
  } catch (e) {
    log.error(e);
  }
}
