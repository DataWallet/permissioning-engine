import {CloudFront} from 'aws-sdk';
import debug from 'debug';

const log = debug(`${(process.env.DEBUG || 'common').split(':')[0]}:aws`);
const uniq = array => [...new Set(array)];

// exported for tests only
export const DEFAULT_FLUSH_TIMER = 5000;
export const queues = new Map();

function scheduleInvalidation(distributionId, spy) {
  return async () => {
    const cf = new CloudFront();
    const {Items} = queues.get(distributionId);
    const invalidationPayload = {
      DistributionId: distributionId,
      InvalidationBatch: {
        CallerReference: `scheduleInvalidation-${Date.now()}`,
        Paths: {
          Quantity: Items.length,
          Items,
        },
      },
    };
    if (spy) {
      spy(invalidationPayload);
    } else {
      await cf.createInvalidation(invalidationPayload).promise();
    }
    queues.delete(distributionId);
    log(`invalidated ${Items.join(', ')}`);
  };
}

/**
 *
 * @param {string} distributionId
 * @param {string[]|string} paths
 * @param {number?} timer - time, in ms, after which the paths from _this_ distribution should be invalidated
 * @param {() => void} spy - for testing only
 */
export default function createInvalidation(
  distributionId,
  paths = [],
  timer = DEFAULT_FLUSH_TIMER,
  spy = null,
) {
  let Items = paths;
  if (!Array.isArray(paths)) {
    if (typeof paths !== 'string') {
      throw new Error(
        `paths must be string or string[], got ${typeof paths} - ${[paths]}`,
      );
    }
    Items = [paths];
  }

  if (!Items.length) {
    return;
  }

  Items = Items.map(path => (path.startsWith('/') ? path : `/${path}`));

  if (queues.has(distributionId)) {
    const {timeout, Items: queuedItems} = queues.get(distributionId);
    Items = uniq([...queuedItems, ...Items]);
    clearTimeout(timeout);
  }

  queues.set(distributionId, {
    Items,
    timeout: setTimeout(scheduleInvalidation(distributionId, spy), timer),
  });
  log(`scheduled invalidating ${Items.join(', ')} in ${timer}ms`);
}
