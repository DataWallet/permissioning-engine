/**
 * @typedef {'pending'|'no-data-found'|'data-found'|'download-ready'|'deleted'|'error'} Status
 * @type {{
 * PENDING: 'pending'
 * NO_DATA_FOUND: 'no-data-found'
 * DATA_FOUND: 'data-found'
 * DOWNLOAD_READY: 'download-ready'
 * DELETED: 'deleted'
 * ERROR: 'error'
 * ACKNOWLEDGED: 'acknowledged'
 * }} STATUSES
 */
export const STATUSES = {
  PENDING: 'pending',
  NO_DATA_FOUND: 'no-data-found',
  DATA_FOUND: 'data-found',
  DOWNLOAD_READY: 'download-ready',
  ACKNOWLEDGED: 'acknowledged',
  DELETED: 'deleted',
  ERROR: 'error',
};

export const USE_CASE_STATUSES = {
  OPT_IN: 'resumed',
  OPT_OUT: 'paused',
};

/**
 * @typedef {'download'|'delete'|'lookup'|'permissions'|'sale'|'rectify'} Action
 * @type {{
 * DELETE: 'delete'
 * DOWNLOAD: 'download'
 * LOOKUP: 'lookup'
 * PERMISSIONS: 'permissions'
 * DO_NOT_SELL: 'sale'
 * RECTIFY: 'rectify'
 * }} ACTIONS
 */
export const ACTIONS = {
  DELETE: 'delete',
  DOWNLOAD: 'download',
  LOOKUP: 'lookup',
  PERMISSIONS: 'permissions',
  DO_NOT_SELL: 'sale',
  RECTIFY: 'rectify',
};

export const USE_CASE_ACTIONS = {
  OPT_IN: 'opt-in',
  OPT_OUT: 'opt-out',
};

export const ACTION_NOUNS = {
  [ACTIONS.DELETE]: 'deletion',
  [ACTIONS.DOWNLOAD]: 'download',
  [ACTIONS.LOOKUP]: 'lookup',
  [ACTIONS.PERMISSIONS]: 'permissions',
  [ACTIONS.DO_NOT_SELL]: 'do-not-sell',
  [ACTIONS.RECTIFY]: 'rectification',
};

export const DUMMY_USER = {
  id: '00000000-0000-0000-0000-000000000001',
  email: 'jsmith@datawallet.com',
  phone: '+4915730707207',
  idToken:
    'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwMDAwMDAwMC0wMDAwLTAwMDAtMDAwMC0wMDAwMDAwMDAwMDEiLCJlbWFpbCI6ImpzbWl0aEBkYXRhd2FsbGV0LmNvbSIsInBob25lIjoiKzQ5MTU3MzA3MDcyMDciLCJpc3MiOiIwMDAwMDAwMC0wMDAwLTAwMDAtMDAwMC0wMDAwMDAwMDAwMDAiLCJpYXQiOjE1NzA4MTEyMTR9.chDjzukpOQeO2wjbZ0Drs2Th3NsHYR2-cYYMGC5Bm7ABQFc0K4D7p6iIJu0y1OgSSbMxgwh2OADGJ7pohHPwgAo2GtO2P5zxBzvtMW1KY7uvziKVtKmPNgawgdVwBCCnsu7lJ8pgQDYJ-VrulV7YXk-lSAaKPVs-LMR4uPrfNq5cUyGMiAPxL3n8X2G3pfVQDuDFwDoHHE9nOXiUDCZZq3wb96t6_XIogYP-FldGDlghT5NLYRG0efHoPGQLCTGkk41n29IZ5U8Q25O-V936JJj4GPmJcMdUTBqgAgbP0v2t3gyj3AQG69Z3mBolWuRsN-v8wit0rff9lryVp0IL5ZQ76RLx4WV2wKfx8q1wdqMEG5W-1nhecaZEWui8echKnA4AHAJbSE1o96Mqs4N6A6ITy3ePRYnk3nA_9oRarg1N0uMP381Fc4gwgeYRj3RahC1mPJa9c-GW7EF1dFM0Vzkh2-BkqiMKD84kMEPb7c9cuyMhfQoD6qcNh3fGzUZTGoDB-9RyPurX0wKmWE_eZSzBzVjF5FoK0k23ElAspk3b5qAUL0E_lrIdI6LwMmkNKc_IdimvXmYmH3-baG156qVIgxT3X65Gy_9bUmpp147OMsxkeInGOY0LUFjzgn9bA5cZjc4nDyNWoDBwVoFxpEC_bFmrqEnCCUbJue-Ik0E',
};
