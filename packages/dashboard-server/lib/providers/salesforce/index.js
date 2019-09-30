import {ACTIONS} from '@datawallet/constants/cosmos';
import {findUser} from '../../models/user';
import {saveSettings as saveSettingsToDb} from '../../models/third-party-integrations';
import getCredentials from './credentials';
import fetchSalesforce from './fetch';

export const PROVIDER_NAME = 'salesforce';

export async function getStatuses({userId}) {
  const {accessToken, tokenInfo} = await getCredentials({userId});

  const lists = await fetchSalesforce({
    path: tokenInfo.urls.query,
    params: {
      q: 'SELECT Id, ApiName FROM TaskStatus',
    },
    accessToken,
  });

  return lists.records.map(list => ({
    id: list.Id,
    name: list.ApiName,
  }));
}

export async function saveSettings({
  userId,
  requestType,
  taskPrefix,
  initialStatus,
  finalStatus,
  successStatus,
  failureStatus,
}) {
  if (!Object.values(ACTIONS).includes(requestType)) {
    throw new Error(`Invalid action ${requestType}`);
  }

  const user = await findUser({id: userId});

  return saveSettingsToDb({
    companyId: user.companyId,
    action: requestType,
    serviceName: PROVIDER_NAME,
    settings: {
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    },
  });
}
