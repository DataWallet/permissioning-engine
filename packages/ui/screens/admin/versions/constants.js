import {EDITED, DELETED, ADDED} from '@datawallet/constants/diff-types';
/* eslint-disable import/prefer-default-export */
export const DIFF_BOX_TYPES = {
  [ADDED]: {color: 'added', text: 'Added a new'},
  [DELETED]: {color: 'deleted', text: 'Removed a'},
  [EDITED]: {color: 'edited', text: 'Edited a'},
};
