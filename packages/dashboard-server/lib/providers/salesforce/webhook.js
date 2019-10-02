/*
HOW TO MAKE A "WEBHOOK" WITH SALESFORCE
=======================================

There is no concept of webhook on planet Salesforce but there are 2 ways of achieving something similar:
- writing a Trigger in their proprietary language Apex that would send a external request
- creating Outbound Messages (OBM) with the appropriate Workflow Rule (WR)

The first one requires learing another language and diving deeper into salesforce, so no.
The second is not necessarily easier but is more "classic" (even though it talks through SOAP messages).

Note however that you cannot create a lot of workflow rules in a classic salesforce account.
The trick will be to create only one WR and one OBM per company that will call our servers every time it's relevant.

The process will be the following:
1. On our dashboard, when a user connects their salesforce account:
  - create and OBM for Task objects with the url it should send the data to
  - create a WR that triggers when the given criteria is met, and sends the OBM

2. On Salesforce, when a user changes a Task and it meets the WR criteria:
  - the OBM is sent to our server endpoint following the SOAP protocol
  - our server parses the message XML and extracts the task data
  - our server sends an ACK to salesforce server to finalize the transaction
*/

import {DASHBOARD_BACK_END_URL, BACK_END_URL} from '@datawallet/constants/urls';
import * as rawWebhooks from '@datawallet/server/lib/services/webhooks';

import {ACTIONS} from '@datawallet/constants/cosmos';
import fetchSalesforce from './fetch';
import getCredentials from './credentials';
import {getAllByUserIdAndServiceName} from '../../models/third-party-integrations';

export const TASK_SUFFIX = '[Datawallet]';

const OBM_NAME = 'datawallet_message';
const RULE_NAME = 'datawallet_rule';

async function findOBM({accessToken, tokenInfo}) {
  const obm = await fetchSalesforce({
    path: `${tokenInfo.urls.tooling_rest}query`,
    accessToken,
    params: {
      q: `SELECT Id FROM WorkflowOutboundMessage WHERE Name='${OBM_NAME}'`,
    },
  });

  if (!obm || obm.size === 0) return null;

  return {id: obm.records[0].Id};
}

function createOBM({accessToken, tokenInfo}) {
  const params = {
    fullName: `Task.${OBM_NAME}`,
    metadata: {
      apiVersion: 46.0,
      integrationUser: tokenInfo.email,
      name: OBM_NAME,
      description:
        'A message sent to Datawallet servers to notify about changes in relevant tasks',
      fields: ['Id', 'Subject', 'Status', 'Description'],
      endpointUrl: `${DASHBOARD_BACK_END_URL}/integrations/salesforce/soap`,
    },
  };

  return fetchSalesforce({
    path: `${tokenInfo.urls.tooling_rest}sobjects/WorkflowOutboundMessage`,
    accessToken,
    fetchOptions: {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(params),
    },
  });
}

async function findRule({accessToken, tokenInfo}) {
  const rule = await fetchSalesforce({
    path: `${tokenInfo.urls.tooling_rest}query`,
    accessToken,
    params: {
      q: `SELECT Id FROM WorkflowRule WHERE Name='${RULE_NAME}'`,
    },
  });

  if (!rule || rule.size === 0) return null;

  return {id: rule.records[0].Id};
}

async function createRule({accessToken, tokenInfo}) {
  const params = {
    FullName: `Task.${RULE_NAME}`,
    Metadata: {
      description: 'Defines which tasks are relevant to Datawallet',
      actions: [
        {
          name: OBM_NAME,
          type: 'OutboundMessage',
        },
      ],
      criteriaItems: [
        {
          field: 'Task.Status',
          operation: 'notEqual',
          value: 'Not Started',
          valueField: null,
        },
        {
          field: 'Task.Subject',
          operation: 'contains',
          value: TASK_SUFFIX,
          valueField: null,
        },
      ],
      active: true,
      triggerType: 'onAllChanges',
    },
  };

  return fetchSalesforce({
    path: `${tokenInfo.urls.tooling_rest}sobjects/WorkflowRule`,
    accessToken,
    fetchOptions: {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(params),
    },
  });
}

export async function setupWebhook(userId) {
  const credentials = await getCredentials({userId});

  let obm = await findOBM(credentials);
  let rule = await findRule(credentials);

  if (!obm) obm = await createOBM(credentials);
  if (!rule) rule = await createRule(credentials);

  return {obm, rule};
}

// @TODO fetch this instead of hardcoding
const USER_ID = 'c65ec897-7586-478a-bfd5-819b34fe0d2f';

export async function handleWebhook(task) {
  // @TODO deal with the other actions
  const action = ACTIONS.LOOKUP;

  const settings = await getAllByUserIdAndServiceName(USER_ID, 'salesforce');
  const actionSetings = settings.find(s => s.action === action);

  // parse task description to find ids :(
  const ids = task.description.split('---').pop();
  const [userId, requestId] = ids
    .split(/(\s|\n)+/g)
    .map(x => x.trim())
    .filter(Boolean);

  if (task.status === actionSetings.settings.successStatus) {
    rawWebhooks.handleLookup({
      body: {
        user: userId,
        requestId,
        link: `${BACK_END_URL}/downloads/${userId}-${requestId}.json`,
      },
    });
  }
}
