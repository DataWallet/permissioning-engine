import trello from './trello';
import salesforce from './salesforce';
import webhookRequests from './webhook-requests';
import webhookPermissions from './webhook-permissions';
import hubspot from './hubspot';

export const requests = {
  trello,
  salesforce,
  webhooks: webhookRequests,
};

export const permissions = {
  webhooks: webhookPermissions,
  hubspot,
};

export const sale = {
  trello,
};
