// eslint-disable-next-line import/order
import {postgresSchema} from './config';
import {resolve, join} from 'path';
import debug from 'debug';

import {receiver} from '@datawallet/bus-stop';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import migrate from '@datawallet/common/node/postgres/migrations';
import {setDebugNamespace} from '@datawallet/common/node/postgres/query';
import allMessagesHandler from './handlers/all-messages';
import internalErrorHandler from './handlers/error-messages';

const serviceName = 'watcher';
const log = debug(`${serviceName}:index`);
setDebugNamespace(serviceName);

let closeReceiver = null;

const sleep = n => new Promise(res => setTimeout(res, n));

export default async function watcher(timeout = 1000 * 60) {
  await migrate(postgresSchema, resolve(join(__dirname, 'migrations')), log);

  if (closeReceiver) {
    return sleep(timeout);
  }

  const handlers = Object.keys(TOPICS)
    .filter(t => TOPICS[t] !== TOPICS.INTERNAL_ERROR)
    .reduce(
      (accum, key) => ({
        ...accum,
        [TOPICS[key]]: allMessagesHandler({log, topic: TOPICS[key]}),
      }),
      {
        [TOPICS.INTERNAL_ERROR]: internalErrorHandler({
          log,
          topic: TOPICS.INTERNAL_ERROR,
        }),
      },
    );

  closeReceiver = await receiver({serviceName, handlers});
  return sleep(timeout);
}
