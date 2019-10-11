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
    'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJqc21pdGgiLCJlbWFpbCI6ImpzbWl0aEBkYXRhd2FsbGV0LmNvbSIsInBob25lIjoiKzQ5MTU3MzA3MDcyMDciLCJpc3MiOiIwMDAwMDAwMC0wMDAwLTAwMDAtMDAwMC0wMDAwMDAwMDAwMDAiLCJpYXQiOjE1NzA4MDk3MTB9.OjC9pWP6GFMYvVLBxdMC2FHIDycTGGecJ9Fw0SGD4XtiKOEpf_D6M2ji8KYjwoFJvvw--Wu_hBEgLyW2Ud35LgJyQsy6sudZJCRzcoYmKnSdexawmOpB39TNphiV93h9_LQgVggFJdv9iyb_9Zrmu9hANyrsGX5GmPQqAEsU99WkIW9nmpYAn9Xyk8Ji2oDGdb7Vmwh6_AkKG-BKWfCEywePQvVyJCIjdEr1jX9ExBqGBVxUXkZrxzuMAit9lhRNQ1Z-zBZbTrKEV4v6NMGHq-NvJp2bZcFS9IBw-VKqfX5ba83Zxez-IFVDNJCCuk44e-_zW-Rv-J-JdWigFC7rZtsll7q8db_T-4UKoWKvCJB6pZ--860M1qRL4-URuEsjb0YwkZ9A2a1bfTE413lJA6YOD-x5Dc_bsjFKv2psxqhy4oSXrdVsLswg65kUeRMnHfALcV6TUeNAG_MeSUsBDjpp5SKhKnLmVOtDMexXcBsOmp-tZx5HElHFmIyTIwIoP_GiLBC1VngeKrL8g4aWb_7csR6zKdcM1aaTga34uYyjkCiHrTgnZemxN2o7IVoZQ0r4TJyO5CD4McAIvaeU-wjAQw8XSygCoUwgI3zcX_mnFN7FrqlAPzQuvuTqQK2Y2JGoYIC_Z8ePMvSMxI2SVbdaNrkymSo8GjIIXP6GYBQ',
};
