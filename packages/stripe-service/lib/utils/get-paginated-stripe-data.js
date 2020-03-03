/**
 * @template T
 * @param {((opts: any) => T)} getterFactory
 * @returns {T}
 */
export default async function getPaginatedStripeData(getterFactory) {
  const stripeResult = {data: []};
  let result;

  while (!result || result.has_more) {
    // eslint-disable-next-line no-await-in-loop
    result = await getterFactory({
      limit: 100,
      starting_after: stripeResult.data.length
        ? stripeResult.data[stripeResult.data.length - 1].id
        : undefined,
    });
    stripeResult.data.push(...result.data);
  }

  return stripeResult;
}
