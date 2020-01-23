import * as integrationImages from '@datawallet/ui/images/integrations';

export const USER_PERMISSIONS_INTEGRATIONS = {
  webhooks: {
    name: 'Permissions Webhooks',
    apiName: 'webhooks',
    description:
      'Webhooks allows Datawallet to send POST requests to user-configured URLs in order to send them a notification about it. .',
    highlighted: true,
    partner: false,
    srcSet: integrationImages.webhooks,
  },
  mypreferences: {
    name: 'MyPreferences',
    apiName: 'mypreferences',
    description: 'Enhance personalization and ensure compliance.',
    highlighted: false,
    partner: true,
    srcSet: integrationImages.onepoint,
  },
  oracle: {
    name: 'Oracle',
    apiName: 'oracle',
    description: 'Sync your customers data use permissions directly to Oracle.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.oracle,
  },
  sap: {
    name: 'SAP',
    apiName: 'sap',
    description: 'Sync your customers data use permissions directly to SAP.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.sap,
  },
  salesforce: {
    name: 'Salesforce',
    apiName: 'salesforce',
    description:
      'Sync your customers data use permissions directly to Salesforce.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.salesforce,
  },
  hubspot: {
    name: 'Hubspot',
    apiName: 'hubspot',
    description:
      'Sync your customers data use permissions directly to Hubspot.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.hubspot,
  },
};
export const DATA_REQUESTS_INTEGRATIONS = {
  webhooks: {
    name: 'Data Request Webhooks',
    apiName: 'webhooks',
    description:
      'Webhooks allows Datawallet to send POST requests to user-configured URLs in order to send them a notification about it.',
    highlighted: true,
    partner: false,
    srcSet: integrationImages.webhooks,
  },
  onepoint: {
    name: 'One Point',
    apiName: 'onepoint',
    description: 'Enhance personalization and ensure compliance.',
    highlighted: false,
    partner: true,
    srcSet: integrationImages.onepoint,
  },
  trello: {
    name: 'Trello',
    apiName: 'trello',
    description:
      'Sync your requests between Datawallet and Trello with this power-up.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.trello,
  },
  salesforce: {
    name: 'Salesforce',
    apiName: 'salesforce',
    description:
      'Sync your requests between Datawallet and Salesforce with this connector.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.salesforce,
  },
  atlassian: {
    name: 'Jira',
    apiName: 'atlassian',
    description:
      'Sync your requests between Datawallet and Jira with this connector.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.jira,
  },
  zapier: {
    name: 'Zapier',
    apiName: 'zapier',
    description:
      'Sync your requests between Datawallet and 1000+ apps with automated workflows using Zapier.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.zapier,
  },
  zendesk: {
    name: 'Zendesk',
    apiName: 'zendesk',
    description:
      'Sync your requests between Datawallet and Zendesk with this app.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.zendesk,
  },
  slack: {
    name: 'Slack',
    apiName: 'slack',
    description: 'Stay up to date on request status right from Slack.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.slack,
  },
};

export const DO_NOT_SELL_INTEGRATIONS = {
  trello: {
    name: 'Trello',
    apiName: 'trello',
    description:
      'Sync your customers do not sell requests between Datawallet and Trello with this power-up.',
    highlighted: false,
    partner: false,
    srcSet: integrationImages.trello,
  },
};
