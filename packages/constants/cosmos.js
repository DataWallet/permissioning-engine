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
    'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJqc21pdGgiLCJlbWFpbCI6ImpzbWl0aEBhbmdlbHMuY29tIiwicGhvbmUiOiIrNDkxNTczMDcwNzIwNyIsImlzcyI6IjAwMDAwMDAwLTAwMDAtMDAwMC0wMDAwLTAwMDAwMDAwMDAwMCIsImlhdCI6MTU3MDc5OTc3N30.J3Ni0whKqLCXHshsC7YNg5wwcFdwAl8S7azh1fYET4SzinDic7h5BF4y05sSBNZhNdhPE79iAy7DvDCOzn-vaASnI1FybMofGypKOqT57uYHwFZAjIkLiIEr1gDKkNrINu5ePMn6jDbrvrDqkdUbZqKcObxxSo7m0TFI7b4Etzy_3VeNxlZA4JOBI0njxmGG6Gf3723SA_J2CW-HRrm8SK0b6-oO4jgjH_oyWrxLtJ7z0cdvHbsXyrM0omWDMhGc76C_qOBvI3CLd74prlgv2Kw-t7YbiMT5CLTcCZnaBoDVC3EABTVqlZW0uhnnR358OuI-JwPr9bV-SmWJpWfNxZxXQtOdwgsynzOJgMFHXXpcfEB6n4dkp_qAblVVCKYYsT2C_FPEDAfsHtFMeCqR_fKNZ30l4ZkDJcUcjMUueozkgnRvv_vEViWL_p2EFimTPrPZ8UADQwj2i_1_dwPMrVGvmtodyFQu1lDienkQQc-c9V66ySOEmo245iv8_AnTDV6H_uFCjWyoVGL5J-a0Gydfd-3-TGKpm82WNwA13Isyc_79Wy5XcSTJjfuw6bCosUMB6mM8mXtEdB1w5ZOWuDBwplaS0HVN_s2MO1z19q0FSS52Tj7TA4_yn96AhOB16rNK1KUegWwtoPFY1U0Kfs1M7bkp4hv5DhRvoSTy60o',
};
