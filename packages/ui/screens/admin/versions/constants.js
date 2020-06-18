import {EDITED, DELETED, ADDED} from '@datawallet/constants/diff-types';
/* eslint-disable import/prefer-default-export */
export const DIFF_BOX_TYPES = {
  [ADDED]: {color: 'added', text: 'Added a new'},
  [DELETED]: {color: 'deleted', text: 'Removed a'},
  [EDITED]: {color: 'edited', text: 'Edited a'},
};

export const COMPANY_SETTINGS_KEY_LABEL_MAP = {
  name: 'Company name',
  customSubomain: 'Custom subdomain',
  homePageUrl: 'Home page',
  phone: 'Customer contact phone',
  serviceHours: 'Customer service hours',
  email: 'Customer contact email',
  helpUrl: 'Contact page',
  address: 'Street / PO Box Address',
  city: 'City',
  state: 'State',
  zip: 'ZIP',
  privacy: 'Privacy Policy',
  privacyUrl: 'Privacy Policy page',
  bannerLocation: 'Banner location',
  doNotSellDisabled: 'Do Not Sell features',
  rectifyEnabled: 'Data rectification features',
};
