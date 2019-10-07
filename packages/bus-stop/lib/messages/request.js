import {ACTIONS} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';

/**
 * @typedef {import('@datawallet/constants/cosmos').Action} Action
 * @typedef {{ userId: string, type: Action, payload: {[x: string]: any}}} Body
 *
 * @param {{ type: Action, userId: string, payload: {[x: string]: any}}} param0
 *
 * @returns {{ topic: NEW_REQUEST, body: Body}}
 */
export default function newRequest({type, userId, payload}) {
  if (!Object.values(ACTIONS).includes(type)) {
    throw new Error(`Invalid action ${type}`);
  }
  return {
    topic: TOPICS.NEW_REQUEST,
    body: {
      userId,
      type,
      payload,
    },
  };
}
