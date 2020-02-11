import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {NewSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {create as createSubscription} from '../models/subscription';

export default async function newSubscriptionHandler(
  msg,
  {accept, reject},
  {log},
) {
  const report = NewSubscription.validate(msg);
  if (report.hasErrors) {
    const errorMessage = `Invalid NewSubscription message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  accept();

  const subscription = NewSubscription.parse(msg);

  try {
    await createSubscription(subscription);
  } catch (e) {
    log.error(e);
  }
}
