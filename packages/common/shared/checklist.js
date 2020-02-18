export default [
  {
    textId: 'dashboard.checklist.company-information',
    textDefault: 'Setup company information',
    path: '/settings/company',
    checked: ({settings}) => {
      if (!settings) {
        return false;
      }

      const {homePageUrl, privacyUrl} = settings;

      return homePageUrl && privacyUrl;
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.contact-information',
    textDefault: 'Setup contact information',
    path: '/settings/company',
    checked: ({settings}) => {
      if (!settings) {
        return false;
      }

      const {phone, serviceHours, email, helpUrl} = settings;

      return phone && serviceHours && email && helpUrl;
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.address',
    textDefault: 'Setup address',
    path: '/settings/company',
    checked: ({settings}) => {
      if (!settings) {
        return false;
      }

      const {address, city, state, zip} = settings;

      return address && city && state && zip;
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.integration',
    textDefault: 'Setup an integration',

    path: '/integrations',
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

    path: '/branding',
    checked: ({personalization}) => {
      if (!personalization) {
        return false;
      }

      return Object.keys(personalization).length > 0;
    },
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.snippet',
    textDefault: 'Add snippet to your website',
    checked: ({settings}) => {
      if (!settings) {
        return false;
      }

      const {hasViewedDevelopersPage} = settings;

      return hasViewedDevelopersPage;
    },
    path: '/settings/developers/snippet',
    trialDaysEarned: 3,
  },
];
