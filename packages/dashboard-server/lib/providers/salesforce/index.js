import {ACTIONS} from '@datawallet/constants/cosmos';
import {findUser} from '../../models/user';
import {saveSettings as saveSettingsToDb} from '../../models/third-party-integrations';
import getCredentials from './credentials';
import fetchSalesforce from './fetch';

export const PROVIDER_NAME = 'salesforce';

export async function getBoards({userId}) {
  const {accessToken, tokenInfo} = await getCredentials({userId});

  const boards = await fetchSalesforce({
    path: `${tokenInfo.urls.sobjects}Task/listviews`,
    accessToken,
  });

  return boards.listviews.map(board => ({
    id: board.id,
    name: board.label,
  }));
}

export async function getLists({userId}) {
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
  selectedBoard,
  selectedInitialList,
  selectedFinalList,
  selectedSuccessList,
  selectedFailureList,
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
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
    },
  });
}
