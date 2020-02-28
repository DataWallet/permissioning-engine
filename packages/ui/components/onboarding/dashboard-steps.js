import React from 'react';
import ContentBox from './tooltip-content';

export const ONBOARDING_SETTINGS_STEP = {
  selector: '.settings-menu',
  content: <ContentBox text="Start by adding your company's information." />,
  className: 'settings-menu',
};
export const ONBOARDING_SETTINGS_FORM_STEP = {
  selector: '.settings-form',
  content: (
    <ContentBox text="The information you provide here will be presented to consumers who use the webform." />
  ),
  className: 'settings-form',
  redirect: '/settings/company',
  action: () => {}, // for some reason this is needed for inputs to work
};
export const ONBOARDING_SETTINGS_SAVE_STEP = {
  selector: '.settings-save-btn',
  content: (
    <ContentBox text="Save the changes you've made. They'll go live once your deploy your first version." />
  ),
  className: 'settings-save-btn',
  redirect: '/settings/company',
};
export const ONBOARDING_INTEGRATIONS_STEP = {
  selector: '.integrations',
  content: (
    <ContentBox text="Next, set up how you'll receive consumers' requests." />
  ),
  className: 'integrations',
};
export const ONBOARDING_DATA_REQUESTS_STEP = {
  selector: '.data-requests',
  content: (
    <ContentBox text="You can choose to use our pre-configured Trello boards (recommended), or to use our Data Request Webhooks to set up your own integration into another ticket/task management software." />
  ),
  className: 'data-requests',
  redirect: '/integrations',
};
export const ONBOARDING_CONNECT_TRELLO_STEP = {
  selector: '.trello-connect',
  content: (
    <ContentBox text="Connect your Trello account. If you don't have one, don't worry, it's free and easy to set up; when you click 'Connect', Trello will guide you through the signup and connection process." />
  ),
  className: 'trello-connect',
  redirect: '/integrations/requests/trello/connect',
};
export const ONBOARDING_TRELLO_CREATE_BOARDS_STEP = {
  selector: '.trello-create-boards',
  content: (
    <ContentBox text="Click here to automatically add our DSR workflow templates to your Trello account. The boards come with a tutorial card to show you how to use them." />
  ),
  className: 'trello-create-boards',
  redirect: '/integrations/requests/trello',
};
export const ONBOARDING_VIEW_DEPLOY = {
  selector: '.deploy-view',
  content: (
    <ContentBox text="Here you can see the changes you made to your setup before they're active." />
  ),
  className: 'deploy-view',
  redirect: '/deploy/new',
};

export const ONBOARDING_DEPLOY = {
  selector: '.deploy',
  content: (
    <ContentBox text="Finally, you will need to deploy the changes you made to make them active. This helps you control when consumer-facing updates go live. (Note: unlike other settings, changes to 'Integrations' go live immediately.)" />
  ),
  className: 'deploy',
  redirect: '/deploy/new',
};
