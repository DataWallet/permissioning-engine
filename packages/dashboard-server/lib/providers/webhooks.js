import {ACTIONS} from '@datawallet/constants/cosmos';
import {saveSettings as saveSettingsToDb} from '../models/third-party-integrations';
import {findUser} from '../models/user';

export const PROVIDER_NAME = 'webhooks';

export async function saveSettings({userId, requestType, url}) {
  if (!Object.values(ACTIONS).includes(requestType)) {
    throw new Error(`Invalid action ${requestType}`);
  }
  const user = await findUser({id: userId});
  return saveSettingsToDb({
    companyId: user.companyId,
    action: requestType,
    serviceName: PROVIDER_NAME,
    settings: {
      url,
    },
  });
}
