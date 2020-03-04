import initStoryshots from '@storybook/addon-storyshots';

import './__mocks__/react-dom';

process.env.STRIPE_PLAN_ID_ESSENTIALS_MONTHLY = 'ESSENTIALS_MONTHLY';
process.env.STRIPE_PLAN_ID_ESSENTIALS_YEARLY = 'ESSENTIALS_YEARLY';
process.env.STRIPE_PLAN_ID_PROFESSIONAL_MONTHLY = 'PROFESSIONAL_MONTHLY';
process.env.STRIPE_PLAN_ID_PROFESSIONAL_YEARLY = 'PROFESSIONAL_YEARLY';

initStoryshots({
  storyNameRegex: /^(?!!)/,
});
