import React from 'react';
import Tour from 'reactour';

export const ONBOARDING_SETTINGS_STEP = {
  selector: '.settings-menu',
  content: 'Set up your company settings here',
  className: 'settings-menu',
};
export const ONBOARDING_SETTINGS_FORM_STEP = {
  selector: '.settings-form',
  content: 'Fill in your company data',
  className: 'settings-form',
  redirect: '/settings/company',
  action: () => {}, // for some reason this is needed for inputs to work
};
export const ONBOARDING_SETTINGS_SAVE_STEP = {
  selector: '.settings-save-btn',
  content: 'Save your company data',
  className: 'settings-save-btn',
  redirect: '/settings/company',
};
export const ONBOARDING_INTEGRATIONS_STEP = {
  selector: '.integrations',
  content: "Set up how you will receive cusomters' request",
  className: 'integrations',
};
export const ONBOARDING_DATA_REQUESTS_STEP = {
  selector: '.data-requests',
  content:
    'Here you can choose how you want your cusomters to send their requests.',
  className: 'data-requests',
  redirect: '/integrations',
};
export const ONBOARDING_CONNECT_TRELLO_STEP = {
  selector: '.trello-connect',
  content: 'Connect your Trello account',
  className: 'trello-connect',
  redirect: '/integrations/requests/trello/connect',
};
export const ONBOARDING_TRELLO_CREATE_BOARDS_STEP = {
  selector: '.trello-create-boards',
  content: 'We will help you setup your trello boards',
  className: 'trello-create-boards',
  redirect: '/integrations/requests/trello',
};

export default function Onboarding(props) {
  return <Tour {...props} />;
}
