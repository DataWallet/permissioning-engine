export default [
  {
    textId: 'dashboard.checklist.company-information',
    textDefault: 'Setup company information',
    path: '/settings/company',
    checked: ({
      company: {
        settings: {homePageUrl, privacyUrl},
      },
    }) => homePageUrl && privacyUrl,
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.contact-information',
    textDefault: 'Setup contact information',
    path: '/settings/company',
    checked: ({
      company: {
        settings: {phone, serviceHours, email, helpUrl},
      },
    }) => phone && serviceHours && email && helpUrl,
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.address',
    textDefault: 'Setup address',
    path: '/settings/company',
    checked: ({
      company: {
        settings: {address, city, state, zip},
      },
    }) => address && city && state && zip,
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.integration',
    textDefault: 'Setup an integration',

    path: '/integrations',
    checked: ({apiSettings = {}}) =>
      Object.values(apiSettings).some(integration =>
        Object.values(integration).some(int => Object.keys(int).length > 0),
      ),
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.branding',
    textDefault: 'Setup branding',

    path: '/branding',
    checked: ({company: {personalization}}) =>
      Object.keys(personalization).length > 0,
    trialDaysEarned: 1,
  },
  {
    textId: 'dashboard.checklist.snippet',
    textDefault: 'Add snippet to your website',
    checked: ({company: {hasViewedDevelopersPage}}) => hasViewedDevelopersPage,
    path: '/settings/developers/snippet',
    trialDaysEarned: 3,
  },
];
