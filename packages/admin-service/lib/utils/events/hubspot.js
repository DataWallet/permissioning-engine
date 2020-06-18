import * as R from 'ramda';
import flatten from 'flat';
import DEFAULT_PERSONALIZATION from '@datawallet/common/shared/default-company-data';

import {isLive} from '@datawallet/constants/environment';
import fetchHubspot from '../../providers/hubspot/fetch';
import objectDiff from '../object-diff';
import EVENTS from './constants';

const {HUBSPOT_API_KEY} = process.env;

if (isLive && !HUBSPOT_API_KEY) {
  throw new Error('process.env.HUBSPOT_API_KEY is required');
}

/**
 * @typedef {keyof VALID_HUBSPOT_PROPS} HubspotProperty
 */
const VALID_HUBSPOT_PROPS = {
  account_company_id: {
    name: 'account_company_id',
    label: 'Account Company Id',
    type: 'string',
  },
  account_setup_at: {
    name: 'account_setup_at',
    label: 'Account Setup At',
    type: 'datetime',
  },
  last_login_at: {
    name: 'last_login_at',
    label: 'Last Login At',
    type: 'datetime',
  },
  account_settings_fields: {
    name: 'account_settings_fields',
    label: 'Account Settings Fields',
    type: 'string',
  },
  account_personalization: {
    name: 'account_personalization',
    label: 'Account Personalization',
    type: 'string',
  },
  checklist_items: {
    name: 'checklist_items',
    label: 'Checklist Items',
    type: 'string',
  },
  subscription_stripe_customer_id: {
    name: 'subscription_stripe_customer_id',
    label: 'Stripe Customer Id',
    type: 'string',
  },
  subscription_trial_ended: {
    name: 'subscription_trial_ended',
    label: 'Stripe Trial Ended',
    type: 'string', // there's no boolean type
  },
  subscription_created_at: {
    name: 'subscription_created_at',
    label: 'Active Stripe Plan Created At',
    type: 'datetime',
  },
  subscription_stripe_active_plan: {
    name: 'subscription_stripe_active_plan',
    label: 'Active Stripe Plan',
    type: 'string',
  },
  subscription_ended_at: {
    name: 'subscription_ended_at',
    label: 'Stripe Subscription Current Period End',
    type: 'datetime',
  },
};

const PREFIX = `https://fake-url-to-be-removed.com`;

/**
 * @param {string} url
 * @returns {string} urlWithApiKey
 */
function appendApiKeyToUrl(url) {
  let urlWithAuth;
  if (url.startsWith('http')) {
    urlWithAuth = new URL(url);
  } else if (url.startsWith('/')) {
    urlWithAuth = new URL(`${PREFIX}${url}`);
  } else {
    urlWithAuth = new URL(`${PREFIX}/${url}`);
  }

  if (!urlWithAuth.searchParams.get('hapikey')) {
    urlWithAuth.searchParams.set('hapikey', HUBSPOT_API_KEY);
  }

  return urlWithAuth.href.replace(PREFIX, '');
}

/**
 *
 * @param {string} path
 */
function hubspotGet(path) {
  return fetchHubspot({
    path: appendApiKeyToUrl(path),
  });
}

/**
 *
 * @param {string} path
 * @param {{[x: string]: any}} body
 * @param {string?} method
 */
function hubspotPost(path, body, method = 'POST') {
  return fetchHubspot({
    path: appendApiKeyToUrl(path),
    fetchOptions: {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body,
    },
  });
}

/**
 *
 * @param {string} path
 * @param {{x: string}: any} body
 */
function hubspotPut(path, body) {
  return hubspotPost(path, body, 'PUT');
}

let isHubspotSetup = false;
async function setupTrackedEvents() {
  if (isHubspotSetup) {
    return;
  }
  const groupName = 'admin-backend-properties';

  let hubspotPropertiesGroup = await hubspotGet(
    `/properties/v1/contacts/groups/named/${groupName}?includeProperties=true`,
  );

  if (hubspotPropertiesGroup.groupsErrorCode === 'GROUP_NOT_FOUND') {
    hubspotPropertiesGroup = await hubspotPost(
      `/properties/v1/contacts/groups`,
      {
        name: groupName,
        displayName: 'Admin Backend Properties',
      },
    );
  }

  // No "bulk update or create property for a group" endpoint
  // so do them one by one
  await Promise.all(
    Object.keys(VALID_HUBSPOT_PROPS).map(async key => {
      const {name, type, label, description} = VALID_HUBSPOT_PROPS[key];
      const hubspotProperty = hubspotPropertiesGroup.properties.find(
        x => x.name === name,
      );

      if (!hubspotProperty) {
        // Create prop in hubspot
        await hubspotPost(`/properties/v1/contacts/properties`, {
          name,
          type,
          groupName,
          label,
          description,
          formField: false,
        });
      } else if (hubspotProperty.type !== type) {
        // Update existing prop
        await hubspotPut(`/properties/v1/contacts/properties/named/${name}`, {
          type,
          groupName,
          // don't override anything else than type and groupName
          // label, description could be set manually by Josh & co
        });
      }
    }),
  );

  isHubspotSetup = true;
}

/**
 *
 * @param {string} email
 * @param {{[x in HubspotProperty]: any}} properties
 */
async function editHubspotProperties(email, properties) {
  await setupTrackedEvents();

  const {properties: currentHubspotProperties} = await hubspotGet(
    `/contacts/v1/contact/email/${email}/profile`,
  );

  const propertiesArray = Object.keys(properties).map(key => ({
    property: key,
    value: properties[key],
  }));

  const propertiesToSave = R.filter(
    ({property, value}) =>
      R.path([property, 'value'], currentHubspotProperties) !== value,
    propertiesArray,
  );

  if (!propertiesToSave.length) {
    return;
  }

  const response = await hubspotPost(
    `/contacts/v1/contact/email/${email}/profile`,
    {
      properties: propertiesToSave,
    },
  );

  if (response.status === 'error') {
    console.log(response); // eslint-disable-line
    throw new Error('Hubspot error', JSON.stringify(response));
  }
}

/**
 * @param {Event} eventName
 * @param {{
 * user: import('../../models/user').User
 * company: import('../../models/company').Company
 * subscription?: import('@datawallet/bus-stop/lib/messages/subscription').UpdatedSubscription
 * }} param0
 */
export default async function forwardToHubspot(
  eventName,
  {user, company, subscription},
) {
  const now = Date.now();
  switch (eventName) {
    case EVENTS.company_confirmation: {
      await editHubspotProperties(user.email, {
        account_company_id: company.id,
        account_setup_at: now,
        last_login_at: now,
      });
      break;
    }
    case EVENTS.user_login: {
      await editHubspotProperties(user.email, {
        last_login_at: now,
      });
      break;
    }

    case EVENTS.account_settings_fields_modified: {
      await editHubspotProperties(user.email, {
        account_settings_fields: R.keys(
          R.pipe(
            R.omit(['id', 'name', 'sendEmailsToUsers']),
            R.filter(Boolean),
          )(company.settings),
        )
          .sort()
          .join(', '),
      });
      break;
    }

    case EVENTS.account_personalization_modified: {
      await editHubspotProperties(user.email, {
        account_personalization: R.keys(
          objectDiff(
            flatten(company.personalization),
            flatten(DEFAULT_PERSONALIZATION),
          ),
        )
          .sort()
          .join(', '),
      });
      break;
    }

    case EVENTS.checklist_items_modified: {
      await editHubspotProperties(user.email, {
        checklist_items: R.keys(company.checklistState)
          .sort()
          .join(', '),
      });
      break;
    }

    case EVENTS.subscription_updated: {
      await editHubspotProperties(user.email, {
        subscription_trial_ended: String(subscription.status !== 'trialing'),
        subscription_created_at: subscription.createdAt.getTime(),
        subscription_stripe_customer_id: subscription.stripeCustomerId,
        subscription_stripe_active_plan: `${subscription.planId}${
          subscription.status === 'trialing' ? ' (trial)' : ''
        }`,
        subscription_ended_at: subscription.currentPeriodEnd.getTime(),
      });
      break;
    }
    default:
      break;
  }
}
