const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const getRandomMs = max => Math.floor(Math.random() * Math.floor(max));

/**
 * @template {{id: string}} T
 * @param {(params: any) => import('stripe').Stripe.ApiListPromise<T>} getterFactory
 * @returns {Promise<T[]>}
 */
export default async function getPaginatedStripeData(getterFactory) {
  const stripeResult = [];
  let result;
  let retries = 1;

  while (!result || result.has_more) {
    try {
      // eslint-disable-next-line no-await-in-loop
      result = await getterFactory({
        limit: 100,
        starting_after: stripeResult.length
          ? stripeResult[stripeResult.length - 1].id
          : undefined,
      });
      stripeResult.push(...result.data);
    } catch (e) {
      if (e.code === 'rate_limit' && retries <= 5) {
        // eslint-disable-next-line no-await-in-loop
        await sleep(getRandomMs(500) * retries);
        retries += 1;
      } else {
        throw e;
      }
    }
  }

  return stripeResult;
}
