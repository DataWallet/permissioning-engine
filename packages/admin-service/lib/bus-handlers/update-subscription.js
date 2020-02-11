import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {UpdateSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {updateStatusByStripeSubscriptionId} from '../models/subscription';

export default async function updateSubscriptionHandler(
  msg,
  {accept, reject},
  {log},
) {
  const report = UpdateSubscription.validate(msg);
  if (report.hasErrors) {
    const errorMessage = `Invalid UpdateSubscription message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  accept();

  const {stripeSubscriptionId, status} = UpdateSubscription.parse(msg);

  try {
    await updateStatusByStripeSubscriptionId({stripeSubscriptionId, status});
  } catch (e) {
    log.error(e);
  }
}
