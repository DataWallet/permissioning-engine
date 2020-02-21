import addDays from 'date-fns/addDays';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {ExtendTrial} from '@datawallet/bus-stop/lib/messages/company';
import {stripe} from '../config';
import Subscription from '../models/subscription';

export default async function handleExtendTrial(
  message,
  {accept, reject},
  {log},
) {
  try {
    const report = ExtendTrial.validate(message);
    if (report.hasErrors) {
      reject({
        condition: PRECONDITION_FAILED,
        description: report.toString(),
      });
      return;
    }

    accept();

    const {id: companyId, days} = ExtendTrial.parse(message);
    const {
      id: stripeSubscriptionId,
      trialEnd,
    } = await Subscription.findByCompanyId({
      companyId,
    });

    const subscription = await stripe.subscriptions.update(
      stripeSubscriptionId,
      {
        trial_end: addDays(trialEnd, days).getTime() / 1000,
      },
    );

    log.info(JSON.stringify(subscription, null, 2));
  } catch (e) {
    log.error(e);
  }
}
