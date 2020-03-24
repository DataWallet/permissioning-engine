/**
 * @template {{id: string}} T
 * @param {(params: any) => import('stripe').Stripe.ApiListPromise<T>} getterFactory
 * @returns {Promise<T[]>}
 */
export default async function getPaginatedStripeData(getterFactory) {
  const stripeResult = [];
  let result;

  while (!result || result.has_more) {
    if (!result || result.has_more) {
      // eslint-disable-next-line no-await-in-loop
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    // eslint-disable-next-line no-await-in-loop
    result = await getterFactory({
      limit: 100,
      starting_after: stripeResult.length
        ? stripeResult[stripeResult.length - 1].id
        : undefined,
    });
    stripeResult.push(...result.data);
  }

  return stripeResult;
}
