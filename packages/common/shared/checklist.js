import * as R from 'ramda';
import DEFAULT_PERSONALIZATION from './default-company-data';

export const validSettings = {
  VIEWED_DEVELOPERS_PAGE: 'VIEWED_DEVELOPERS_PAGE',
  EXPLORED_NO_ACCOUNT_FLOW: 'EXPLORED_NO_ACCOUNT_FLOW',
};

export const items = [
  {
    textId: 'dashboard.checklist.company-information',
    textDefault: 'Setup company information',
    actions: [
      {
        redirect: '/settings/company',
        state: {
          highlightedSection: 'company-information',
        },
      },
    ],
    checked: ({settings}) => {
      if (!settings) {
        return false;
      }

      const {homePageUrl, privacyUrl} = settings;

      return Boolean(homePageUrl && privacyUrl);
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.contact-information',
    textDefault: 'Setup contact information',
    actions: [
      {
        redirect: '/settings/company',
        state: {
          highlightedSection: 'contact-information',
        },
      },
    ],
    checked: ({settings}) => {
      if (!settings) {
        return false;
      }

      const {phone, serviceHours, email, helpUrl} = settings;

      return Boolean(phone && serviceHours && email && helpUrl);
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.address',
    textDefault: 'Setup address',
    actions: [
      {
        redirect: '/settings/company',
        state: {
          highlightedSection: 'address',
        },
      },
    ],
    checked: ({settings}) => {
      if (!settings) {
        return false;
      }

      const {address, city, state, zip} = settings;

      return Boolean(address && city && state && zip);
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.integration',
    textDefault: 'Setup an integration',
    actions: [
      {
        redirect: '/settings/integrations',
      },
    ],
    checked: ({apiSettings}) => {
      if (!apiSettings) {
        return false;
      }
      return Object.values(apiSettings).some(integration =>
        Object.values(integration).some(int => Object.keys(int).length > 0),
      );
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.branding',
    textDefault: 'Setup branding',
    actions: [
      {
        redirect: '/branding',
      },
    ],
    checked: ({personalization}) => {
      if (!personalization) {
        return false;
      }

      return (
        Object.keys(personalization).length > 0 &&
        R.not(R.equals(DEFAULT_PERSONALIZATION, personalization))
      );
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.snippet',
    textDefault: 'Add links to your website',
    checked: ({checklistState}) =>
      Boolean(
        checklistState && checklistState[validSettings.VIEWED_DEVELOPERS_PAGE],
      ),
    actions: [
      {
        redirect: '/developers/snippet',
      },
      {
        fetch: [
          `/checklist`,
          {
            method: 'POST',
            body: JSON.stringify({
              itemId: validSettings.VIEWED_DEVELOPERS_PAGE,
            }),
          },
        ],
      },
    ],
    trialDaysEarned: 3,
  },
  {
    textId: 'dashboard.checklist.explore-no-account-flow',
    textDefault: 'Explore the no account flow',
    checked: ({checklistState}) =>
      Boolean(
        checklistState &&
          checklistState[validSettings.EXPLORED_NO_ACCOUNT_FLOW],
      ),
    actions: [
      {
        launch: {
          noAccountFlow: true,
        },
      },
      {
        fetch: [
          `/checklist`,
          {
            method: 'POST',
            body: JSON.stringify({
              itemId: validSettings.EXPLORED_NO_ACCOUNT_FLOW,
            }),
          },
        ],
      },
    ],
  },
  {
    textId: 'dashboard.checklist.privacy-policy',
    textDefault: 'Update Privacy Policy',
    actions: [
      {
        redirect: '/settings/company',
        state: {
          highlightedSection: 'company-information',
        },
      },
    ],
    checked: ({settings}) => {
      if (!settings) {
        return false;
      }

      const {privacyUrl} = settings;
      return Boolean(privacyUrl);
    },
  },
];
