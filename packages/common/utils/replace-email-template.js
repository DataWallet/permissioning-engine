/**
 *
 * @param {string} str
 * @param {any} data
 * @param {((prop: string, data: any) => boolean)} shouldIgnoreMissing
 */
const replaceTemplate = (str, data, shouldIgnoreMissing = null) =>
  str.replace(/%%([^%]+?)%%/g, (match, x) => {
    const trimmed = x.trim();
    if (!data || !data[trimmed]) {
      if (!shouldIgnoreMissing || !shouldIgnoreMissing(trimmed, data)) {
        throw new Error(`${trimmed} was not defined in data`);
      }
      return '';
    }
    return data[trimmed];
  });

export default replaceTemplate;
