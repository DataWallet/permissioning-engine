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
  } else {
    requiredIdentityPieces = 3;
  }

  return requiredIdentityPieces;
}

/**
 *
 * @param {import('@datawallet/constants/cosmos').Action} requestType
 */
export function daysToFullfill(requestType) {
  if (requestType === ACTIONS.DO_NOT_SELL) {
    return 15;
  }
  return 45;
}
