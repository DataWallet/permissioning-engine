import {ACTIONS} from '@datawallet/constants/cosmos';

/**
 *
 * @param {import('@datawallet/constants/cosmos').Action} requestType
 */
export function minRequirements(requestType) {
  let requiredIdentityPieces;
  if (requestType === ACTIONS.DO_NOT_SELL) {
    requiredIdentityPieces = 1;
  } else if (requestType === ACTIONS.LOOKUP) {
    requiredIdentityPieces = 2;
  } else if (requestType === ACTIONS.RECTIFY) {
    requiredIdentityPieces = 2;
  } else {
    requiredIdentityPieces = 3;
  }

  return requiredIdentityPieces;
}

const FOURTY_FIVE_DAYS = 45;
const FIFTEEN_DAYS = 15;

/**
 *
 * @param {import('@datawallet/constants/cosmos').Action} requestType
 */
export function daysToFullfill(requestType) {
  if (requestType === ACTIONS.DO_NOT_SELL) {
    return FIFTEEN_DAYS;
  }
  return FOURTY_FIVE_DAYS;
}

/**
 *
 * @param {import('@datawallet/constants/cosmos').Action} requestType
 */
export function getAvailableModules(requestType) {
  if (requestType === ACTIONS.DO_NOT_SELL) {
    return ['email'];
  }
  if (requestType === ACTIONS.LOOKUP) {
    return ['email', 'identity'];
  }
  if (requestType === ACTIONS.DELETE || requestType === ACTIONS.DOWNLOAD) {
    return ['email', 'phone', 'identity'];
  }
  if (requestType === ACTIONS.RECTIFY) {
    return ['email', 'rectify'];
  }

  return [];
}
