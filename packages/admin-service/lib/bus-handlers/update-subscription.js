import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {UpdateSubscription} from '@datawallet/bus-stop/lib/messages/subscription';
import {getAllByCompanyId as getIntegrations} from '../models/third-party-integrations';
import {runWaitingActions} from '../providers';
import {setIntegrationsActive} from '../models/company';
import sendEvent, {EVENTS} from '../utils/send-event';
import {findCompanyOwner} from '../models/user';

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

  const subscription = UpdateSubscription.parse(msg);
  const {companyId, status} = subscription;

  try {
    if (status === 'active' || status === 'trialing') {
      await setIntegrationsActive({id: companyId, integrationsActive: true});
      const activeIntegrations = await getIntegrations(companyId);
      await Promise.all(
        activeIntegrations.map(({action}) =>
          runWaitingActions(companyId, action),
        ),
      );
    } else {
      await setIntegrationsActive({id: companyId, integrationsActive: false});
    }
  } catch (e) {
    log.error(e);
  }

  sendEvent(EVENTS.subscription_updated, {
    userId: (await findCompanyOwner(companyId)).id,
    subscription,
  });
}
