import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {UpdateSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {updateStatusByStripeSubscriptionId} from '../models/subscription';
import {getAllByCompanyId as getIntegrations} from '../models/third-party-integrations';
import {findBySubscriptionId} from '../models/company';
import {runWaitingActions} from '../providers';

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

    // TODO: agree on constants to use here
    if (status === 'paid') {
      const company = await findBySubscriptionId(stripeSubscriptionId);
      const activeIntegrations = await getIntegrations(company.id);
      await Promise.all(
        activeIntegrations.map(({action}) =>
          runWaitingActions(company.id, action),
        ),
      );
    }
  } catch (e) {
    log.error(e);
  }
}
