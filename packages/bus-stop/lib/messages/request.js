import {ACTIONS} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';

/**
 * @typedef {import('@datawallet/constants/cosmos').Action} Action
 * @typedef {{ userId: string, requestId: string, companyId: string, type: Action, payload: {[x: string]: any}}} Body
 *
 * @param { Body } param0
 *
 * @returns {{ topic: NEW_REQUEST, body: Body}}
 */
export default function newRequest({
  type,
  userId,
  companyId,
  requestId,
  payload,
}) {
  if (!Object.values(ACTIONS).includes(type)) {
    throw new Error(`Invalid action ${type}`);
  }
  return {
    topic: TOPICS.NEW_REQUEST,
    body: {
      requestId,
      userId,
      companyId,
      type,
      payload,
    },
  };
}
