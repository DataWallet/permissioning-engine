import debug from 'debug';
import {isDev} from '@datawallet/constants/environment';

import {findByUserId} from '../models/company';
import {findUser} from '../models/user';
import EVENTS from './events/constants';
import forwardToHubspot from './events/hubspot';

export {EVENTS};

const log = debug(`admin-service:send-event`);

/**
 *
 * @param {import('./events/constants').Event} eventName
 * @param {{
 *  userId?: string
 *  subscription?: import('@datawallet/bus-stop/lib/messages/subscription').UpdatedSubscription
 * }} param1
 */
export default async function sendEvent(eventName, {userId, subscription}) {
  if (isDev) {
    log('[SKIP] sendEvent', eventName, {userId, subscription});
    return;
  }

  try {
    const [user, company] = await Promise.all([
      findUser({id: userId}),
      findByUserId(userId),
    ]);

    await Promise.all([
      forwardToHubspot(eventName, {user, company, subscription}),
    ]);
    log('[SUCCESS] sendEvent', eventName, {userId});
  } catch (e) {
    log('[ERROR] sendEvent: Couldnt send event for', eventName, {userId}, e);
  }
}
