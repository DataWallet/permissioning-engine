export const STATUSES = {
  PENDING: 'pending',
  NO_DATA_FOUND: 'no-data-found',
  DATA_FOUND: 'data-found',
  DOWNLOAD_READY: 'download-ready',
  DELETED: 'deleted',
};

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
};
