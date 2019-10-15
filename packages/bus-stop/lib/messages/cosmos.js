import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';

/**
 * @typedef {{ useCaseIds: string[], transactionHash: string }} Body
 *
 * @param {{ useCaseIds: string[], transactionHash: string }} param0
 *
 * @returns {{ topic: COSMOS_OPT_OUT_FROM_USECASES_OK, body: Body}}
 */
export function newCosmosOptOutFromUseCasesOk({useCaseIds, transactionHash}) {
  return {
    topic: TOPICS.COSMOS_OPT_OUT_FROM_USECASES_OK,
    body: {
      useCaseIds,
      transactionHash,
    },
  };
}

export function newCosmosOptInToUseCasesOk() {}

const {COSMOS_NEW_REQUEST_OK, COSMOS_UPDATE_REQUEST_STATUS_OK} = TOPICS;
/**
 * @typedef {import('@datawallet/constants/cosmos').Action} Action
 * @typedef {{
 *  userId: string,
 *  requestId: string,
 *  companyId: string,
 *  type: Action,
 *  payload: {[x: string]: any},
 *  txDetails: {[x: string]: any}
 * }} NewRequest
 *
 * @param { NewRequest } param0
 *
 * @returns {{ topic: string, body: NewRequest}}
 */
export function newCosmosRequestOK({
  type,
  userId,
  companyId,
  requestId,
  payload,
  txDetails,
}) {
  if (!Object.values(ACTIONS).includes(type)) {
    throw new Error(`Invalid action ${type} for request ${requestId}`);
  }
  return {
    topic: COSMOS_NEW_REQUEST_OK,
    body: {
      requestId,
      userId,
      companyId,
      type,
      payload,
      txDetails,
    },
  };
}

/**
 * @typedef {import('@datawallet/constants/cosmos').Status} Status
 * @typedef {{
 *  requestId: string,
 *  companyId: string,
 *  userId: string,
 *  status: Status,
 *  downloadURL?: string,
 *  txDetails: {[x: string]: any}
 * }} UpdateRequestStatus
 *
 * @param { UpdateRequestStatus } param0
 *
 * @returns {{ topic: string, body: UpdateRequestStatus}}
 */
export function newCosmosUpdateRequestStatusOK({
  requestId,
  userId,
  companyId,
  status,
  downloadURL,
  txDetails,
}) {
  if (!Object.values(STATUSES).includes(status)) {
    throw new Error(`Invalid status ${status} for request ${requestId}`);
  }

  return {
    topic: COSMOS_UPDATE_REQUEST_STATUS_OK,
    body: {
      requestId,
      companyId,
      userId,
      status,
      downloadURL,
      txDetails,
    },
  };
}
