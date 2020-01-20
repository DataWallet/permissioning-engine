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

import debug from 'debug';
import getS3FileDownloadURL from '@datawallet/common/node/aws/get-s3-file-download-url';
import {isLive} from '@datawallet/constants/environment';
import {WEBHOOK_URL, DATA_UPLOAD_BUCKET} from '@datawallet/constants/urls';
import {STATUSES} from '@datawallet/constants/cosmos';
import {send} from '@datawallet/bus-stop';
import {UpdateRequestStatus} from '@datawallet/bus-stop/lib/messages/request';
import {aws} from '../../config';
import fetchSalesforce from './fetch';
import getCredentials from './credentials';
import {getAllByCompanyIdAndServiceName} from '../../models/third-party-integrations';
import {createOrUpdateWebhook} from '../../models/webhooks';
import {
  fulfill as fulfillPendingRequest,
  get as getPendingRequest,
  updateMetadata,
} from '../../models/pending-requests';
import {
  getStatuses,
  formatSalesforceDescription,
  TASK_SUFFIX,
  SERVICE_NAME,
} from './helpers';
import {updateRequest} from '../../models/user-activity';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

const log = debug(`admin-service:webhooks:salesforce`);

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

export async function deleteOBM(obmId, {accessToken, tokenInfo}) {
  await fetchSalesforce({
    path: `${tokenInfo.urls.tooling_rest}sobjects/WorkflowOutboundMessage/${obmId}`,
    accessToken,
    fetchOptions: {
      method: 'DELETE',
    },
  });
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
      endpointUrl: `${WEBHOOK_URL}/webhooks/salesforce/soap`,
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

export async function deleteRule(ruleId, {accessToken, tokenInfo}) {
  await fetchSalesforce({
    path: `${tokenInfo.urls.tooling_rest}sobjects/WorkflowRule/${ruleId}`,
    accessToken,
    fetchOptions: {
      method: 'DELETE',
    },
  });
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

export async function setupWebhook(companyId) {
  const credentials = await getCredentials({companyId});

  const existingOBM = await findOBM(credentials);
  if (existingOBM) {
    await deleteOBM(existingOBM.id, credentials);
  }
  const existingRule = await findRule(credentials);
  if (existingRule) {
    await deleteRule(existingRule.id, credentials);
  }

  const [obm, rule] = await Promise.all([
    createOBM(credentials),
    createRule(credentials),
  ]);

  await createOrUpdateWebhook(
    companyId,
    SERVICE_NAME,
    '*',
    JSON.stringify({obm, rule}),
  );

  return {obm, rule};
}

export async function handleWebhook(task) {
  const {id: externalId} = task;
  const {
    userId,
    requestId,
    companyId,
    correlationId,
    metadata,
  } = await getPendingRequest(externalId);

  const [{accessToken, tokenInfo}, allSettings, statuses] = await Promise.all([
    getCredentials({companyId}),
    getAllByCompanyIdAndServiceName(companyId, SERVICE_NAME),
    getStatuses({companyId}),
  ]);

  const actionSettings = allSettings.find(x => x.action === metadata.action);
  if (!actionSettings) {
    // todo
    log('todo: NO SETTINGS FOUND');
    return;
  }

  const {action, settings} = actionSettings;
  const previousStatusId = metadata.last_status;
  const statusId = statuses.find(x => x.name === task.status).id;

  if (statusId === previousStatusId) {
    // skip
    return;
  }

  await updateMetadata(externalId, {last_status: statusId});

  if (
    action === 'lookup' &&
    task.status !== settings.successStatus &&
    task.status !== settings.failureStatus
  ) {
    // skip
    return;
  }
  if (task.status !== settings.finalStatus) {
    // skip
    return;
  }

  let downloadURL;
  if (
    (action === 'lookup' && task.status === settings.successStatus) ||
    action === 'download'
  ) {
    log('check for file upload!');

    try {
      downloadURL = await getS3FileDownloadURL({
        Bucket: DATA_UPLOAD_BUCKET,
        Key: requestId,
        awsCredentials,
      });
    } catch (e) {
      if (e.message === 'File not found') {
        const Status = statuses.find(x => x.id === previousStatusId).name;
        await fetchSalesforce({
          path: `${tokenInfo.urls.sobjects}Task/${externalId}`,
          accessToken,
          fetchOptions: {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
              Status,
              Description: formatSalesforceDescription(`${task.description}

---
⚠️ This task was moved back to "${Status}" for the following reason: File not found. Did you forget to use the link provided above?
${new Date().toUTCString()}
---
`),
            }),
          },
        });
        await updateMetadata(externalId, {last_status: previousStatusId});
      } else {
        log('getDownloadURL', requestId, e);
      }
      return;
    }
  }

  const status =
    task.status === settings.successStatus
      ? STATUSES.DOWNLOAD_READY
      : STATUSES.NO_DATA_FOUND;

  await send(
    UpdateRequestStatus.serialize({
      correlationId,
      userId,
      requestId,
      companyId,
      status,
      downloadURL,
    }),
  );

  await fulfillPendingRequest(externalId);
  await updateRequest({
    correlationId,
    status,
    externalId,
  });
}
