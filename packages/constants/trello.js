/* eslint-disable import/prefer-default-export */
import {ACTIONS} from './cosmos';

export const TRELLO_BOARD_LIST = [
  {
    id: '5e219365b65cd66e7654f21d',
    name: 'Download requests',
    requestType: ACTIONS.DOWNLOAD,
  },
  {
    id: '5e2193447e3d71570388be7e',
    name: 'Data categories requests',
    requestType: ACTIONS.LOOKUP,
  },
  {
    id: '5e219372b69beb6f8e3a15ed',
    name: 'Delete requests',
    requestType: ACTIONS.DELETE,
  },
  {
    id: '5e53fcc8da57777faf2c4bde',
    name: 'Do not sell requests',
    requestType: ACTIONS.DO_NOT_SELL,
  },
  {
    id: '5ee943715ed6571bb0d60048',
    name: 'Rectification requests',
    requestType: ACTIONS.RECTIFY,
  },
];
