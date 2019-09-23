import fetch from 'node-fetch';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {passport} from '../config';
import {
  findByUserIdAndServiceName as findCreds,
  updateToken,
} from '../models/third-party-credentials';
import {findUser} from '../models/user';
import {
  getAllByUserIdAndServiceName as getAllSettings,
  saveSettings as saveSettingsToDb,
} from '../models/third-party-integrations';

const SALESFORCE_ENTRY_URL =
  'https://login.salesforce.com/services/oauth2/userinfo';

const SALESFORCE_TOKEN_URL =
  'https://login.salesforce.com/services/oauth2/token';

function buildURL(path, params = {}) {
  let res = path;

  Object.keys(params).forEach((paramKey, i) => {
    const symbol = i === 0 ? '?' : '&';
    const paramValue = encodeURIComponent(params[paramKey]);
    res += `${symbol}${paramKey}=${paramValue}`;
  });

  return res;
}

function fetchSalesforce({path, accessToken, params = {}, fetchOptions = {}}) {
  const options = {...fetchOptions};

  if (accessToken) {
    options.headers = {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
    };
  }

  return fetch(
    buildURL(path, {
      ...params,
    }),
    options,
  ).then(response => {
    if (response.ok) {
      return response.json();
    }
    return response.text().then(text => {
      throw text;
    });
  });
}

function fetchUserInfo(accessToken) {
  return fetchSalesforce({
    path: SALESFORCE_ENTRY_URL,
    params: {
      version: 'latest',
      format: 'json',
      access_token: accessToken,
    },
  });
}

async function refreshAndFetchUserInfo(refreshToken, companyId) {
  // refresh token if expired
  const refreshed = await fetchSalesforce({
    path: SALESFORCE_TOKEN_URL,
    params: {
      grant_type: 'refresh_token',
      client_id: passport.salesforce.clientID,
      client_secret: passport.salesforce.clientSecret,
      refresh_token: refreshToken,
    },
    fetchOptions: {
      method: 'POST',
    },
  });

  await updateToken({
    accessToken: refreshed.access_token,
    serviceName: 'salesforce',
    companyId,
  });

  return fetchUserInfo(refreshed.access_token);
}

async function getCredentials({userId}) {
  const credentials = await findCreds(userId, 'salesforce');

  if (!credentials) {
    throw new Error(`Salesforce is not connected for user ${userId}`);
  }

  let tokenInfo;

  const {accessToken, refreshToken, tokenSecret, companyId} = credentials;

  try {
    tokenInfo = await fetchUserInfo(accessToken);
  } catch (e) {
    tokenInfo = await refreshAndFetchUserInfo(refreshToken, companyId);
  }

  return {accessToken, tokenSecret, tokenInfo};
}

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
    serviceName: 'salesforce',
    settings: {
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
    },
  });
}

export async function getSettings({userId}) {
  const settings = await getAllSettings(userId, 'salesforce');
  return settings;
}

/*

HOW TO MAKE A "WEBHOOK" WITH SALESFORCE
=======================================

1. Create an Outbound Message (OBM)

This is the way to send messages to external servers with salesforce.
Unfortunately, this request is following the SOAP protocol so it'll require some more work on our side to decrypt.

- method = POST
- endpoint = https://eu25.salesforce.com/services/data/v46.0/tooling/sobjects/WorkflowOutboundMessage
- body example =
```JSON
{
  "fullName": "Task.message_name",
  "metadata": {
    "apiVersion": 46.0,
    "integrationUser": "email@company.com",
    "name": "message_name",
    "endpointUrl": "https://www.example.com"
  }
}
```

2. Create a Workflow Rule

Salesforce can react to events with a workflow rule.
This rule will then trigger the action of our choice, in our case, sending the Outbound Message.


- method = POST
- endpoint = https://eu25.salesforce.com/services/data/v46.0/tooling/sobjects/WorkflowRule
- body example =
```JSON
{
	"FullName": "Task.rule_name",
  "Metadata": {
    "actions": [
      {
        "name": "message_name",
        "type": "OutboundMessage"
      }
    ],
    "criteriaItems": [
      {
          "field": "Task.Status",
          "operation": "notEqual",
          "value": "Not Started",
          "valueField": null
      }
    ],
    "active": true,
    "triggerType": "onCreateOrTriggeringUpdate"
  }
}
```

3. Implement the OBM listener

Create an endpoint on the API to react to salesforce OBM.
The request being sent in SOAP, we must deal with it in a special way.

Here's an example: https://github.com/jeffdonthemic/salesforce-obm-catcher/blob/master/routes/obm.js

*/
