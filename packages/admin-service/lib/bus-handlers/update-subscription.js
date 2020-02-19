import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {UpdateSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {getAllByCompanyId as getIntegrations} from '../models/third-party-integrations';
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

  const {companyId, status} = UpdateSubscription.parse(msg);

  try {
    // TODO: agree on constants to use here
    if (status === 'active' || status === 'trialing') {
      const activeIntegrations = await getIntegrations(companyId);
      await Promise.all(
        activeIntegrations.map(({action}) =>
          runWaitingActions(companyId, action),
        ),
      );
    }
  } catch (e) {
    log.error(e);
  }
}
