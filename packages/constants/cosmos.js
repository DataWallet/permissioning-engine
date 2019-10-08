/**
 * @typedef {'pending'|'no-data-found'|'data-found'|'download-ready'|'deleted'} Status
 * @type {{
 * PENDING: 'pending'
 * NO_DATA_FOUND: 'no-data-found'
 * DATA_FOUND: 'data-found'
 * DOWNLOAD_READY: 'download-ready'
 * DELETED: 'deleted'
 * }} STATUSES
 */
export const STATUSES = {
  PENDING: 'pending',
  NO_DATA_FOUND: 'no-data-found',
  DATA_FOUND: 'data-found',
  DOWNLOAD_READY: 'download-ready',
  DELETED: 'deleted',
};

/**
 * @typedef {'download'|'delete'|'lookup'} Action
 * @type {{
 * DELETE: 'delete'
 * DOWNLOAD: 'download'
 * LOOKUP: 'lookup'
 * }} ACTIONS
 */
export const ACTIONS = {
  DELETE: 'delete',
  DOWNLOAD: 'download',
  LOOKUP: 'lookup',
};

export const ACTION_NOUNS = {
  [ACTIONS.DELETE]: 'deletion',
  [ACTIONS.DOWNLOAD]: 'download',
  [ACTIONS.LOOKUP]: 'lookup',
};

export const DUMMY_USER = {
  id: 'jsmith',
  email: 'jsmith@datawallet.com',
  phone: '+4915730707207',
  idToken:
    'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJqc21pdGgiLCJlbWFpbCI6ImpzbWl0aEBkYXRhd2FsbGV0LmNvbSIsInBob25lIjoiKzQ5MTU3MzA3MDcyMDciLCJpc3MiOiJHTSIsImlhdCI6MTU3MDAwNjYxNn0.Lg9HMTRWQW_mJGdS5-unbB3S_wnkgmDdDvWsbc0SaE6kj_FiUiXqeDQxHiE-ccYvg079fS8A3W3v_Y_mZcULOt6cQuXhkQK6aZp4YUZ9HWjpI41oYhXQQTuijTGIEuOYlx-5055mih5j7w61E9E-eIzX344So0bjwvksGWT7G71JeeXdR6707693t0beOJmjEa_rhCbvOJgjUgGWU-abOvBHdrs8_nzl1hTU7s0SAYvakn877ywT40UuVUG8i32Efjt_3Jg9n5TLrEG8LJPJF6LEFl-e2Hi99rSwdTu0helWNbNg7sINwRRMwSyJVRr-XS3nC71NGR7l1SvshY_9PunJyQlWwuHTTtaK3_pwLTcy43hr8KmiAu7oG26oqEhAdcwQIU9NADVyHvyQ7y6Xgo9Cn0jvu-eDLMAOloBxOkno9nsg_44LiEqKcBlh_TQr2CREDoFukZlqjStuUG8oNRL1gEI8AMpRMX0KxzI5aL9nw-VoDXTsMvmD8KjIeablpbvasVqTejiOQVIRSAagxi4E7zSK1_kY9ttfvDqXTRfzhIeWzvSOCU4em0Xn7k_O6GFb6l_o2JXXCAJyMqSYAe8_UKGXO1NyU_aWGSrf112cWADU5b5QiE1l0tdvgv22RZwQdZ22lDe0LkN5XvpEpQkq15f4bQhILjFjv1EAnmg',
};

/**
 * @typedef {'mined'|'error'} TransactionStatus
 */
export const TRANSACTION_STATUS = {
  MINED: 'mined',
  ERROR: 'error',
};
