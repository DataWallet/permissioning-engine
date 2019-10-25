import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';

const {NEW_REQUEST, UPDATE_REQUEST_STATUS} = TOPICS;
/**
 * @typedef {import('@datawallet/constants/cosmos').Action} Action
 * @typedef {{ userId: string, requestId: string, companyId: string, type: Action, payload: {[x: string]: any}}} NewRequest
 *
 * @param { NewRequest & {correlationId: string} } param0
 *
 * @returns {{ topic: string, body: NewRequest, correlationId: string}}
 */
export function newRequest({
  type,
  userId,
  companyId,
  requestId,
  payload,
  correlationId,
}) {
  if (!Object.values(ACTIONS).includes(type)) {
    throw new Error(`Invalid action ${type} for request ${requestId}`);
  }
  return {
    topic: NEW_REQUEST,
    correlationId,
    body: {
      requestId,
      userId,
      companyId,
      type,
      payload,
    },
  };
}

/**
 * @typedef {import('@datawallet/constants/cosmos').Status} Status
 * @typedef {{ requestId: string, companyId: string, userId: string, status: Status, downloadURL?: string, error?: string}} UpdateRequestStatus
 *
 * @param { UpdateRequestStatus & {correlationId: string} } param0
 *
 * @returns {{ topic: string, body: UpdateRequestStatus, correlationId: string}}
 */
export function updateRequestStatus({
  correlationId,
  requestId,
  companyId,
  userId,
  status,
  downloadURL,
  error,
}) {
  if (!Object.values(STATUSES).includes(status)) {
    throw new Error(`Invalid status ${status} for request ${requestId}`);
  }

  return {
    topic: UPDATE_REQUEST_STATUS,
    correlationId,
    body: {
      requestId,
      companyId,
      userId,
      status,
      error,
      downloadURL,
    },
  };
}
