/**
 * @typedef {keyof EVENTS} Event
 */

/* prettier-ignore-start */
const EVENTS = {
  /* AUTH */
  user_login: 'user_login',
  company_creation: 'company_creation',
  company_confirmation: 'company_confirmation',

  /* SETTINGS */
  account_settings_fields_modified: 'account_settings_fields_modified',
  account_personalization_modified: 'account_personalization_modified',
  checklist_items_modified: 'checklist_items_modified',

  /* SUBSCRIPTION */
  subscription_updated: 'subscription_updated',

  /* UI TODO */
  // dashboard_open: 'dashboard_open',
  // dashboard_close: 'dashboard_close',
  // pageview: 'pageview',
  // subscription_updated: 'subscription_updated',
};
/* prettier-ignore-end */

export default EVENTS;
