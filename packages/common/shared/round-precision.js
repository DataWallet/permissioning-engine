/**
 *
 * @param {number} n
 * @param {number} precision
 */
export default function roundWithPrecision(n, precision = null) {
  if (!precision) {
    return Math.round(n);
  }
  const adjuster = 10 ** precision;
  return Math.round((n + Number.EPSILON) * adjuster) / adjuster;
}
