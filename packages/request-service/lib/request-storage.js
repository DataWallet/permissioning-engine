import {STATUSES} from '@datawallet/constants/cosmos';
import storageImplementation from './helpers/redis';

const getKey = userId => `user_requests_${userId}`;

export async function createRequest(userId, action, data) {
  return storageImplementation.lpush(
    getKey(userId),
    JSON.stringify({
      ...data,
      action,
      requestedTs: Date.now(),
      status: STATUSES.PENDING,
      doneTs: null,
    }),
  );
}

export async function getRequests(userId) {
  const items = await storageImplementation.lrange(getKey(userId), 0, -1);
  return items.map(a => JSON.parse(a));
}

export async function getRequest(userId, requestId) {
  const items = await getRequests(userId);
  return items.find(i => i.requestId === requestId);
}

export async function updateRequest(userId, requestId, updates) {
  const items = await getRequests(userId);
  const index = items.findIndex(value => value.requestId === requestId);
  const item = items.find(value => value.requestId === requestId);

  await storageImplementation.lset(
    getKey(userId),
    index,
    JSON.stringify({
      ...item,
      ...updates,
      doneTs: Date.now(),
    }),
  );
}
