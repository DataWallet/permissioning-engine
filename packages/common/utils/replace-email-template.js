/**
 *
 * @param {string} str
 * @param {any} data
 * @param {boolean} loose
 */
const replaceTemplate = (str, data, loose = false) =>
  str.replace(/%%([^%]+?)%%/g, (match, x) => {
    const trimmed = x.trim();
    if (!data || !data[trimmed]) {
      if (!loose) {
        throw new Error(`${trimmed} was not defined in data`);
      }
      return match;
    }
    return data[trimmed];
  });

export default replaceTemplate;
