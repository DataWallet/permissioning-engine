import get from 'lodash/get';
import set from 'lodash/set';

function expandAll(object) {
  if (typeof object !== 'object' || !object) {
    return object;
  }

  const result = {};
  Object.keys(object).forEach(key => {
    const value = object[key];
    const parts = key.split('.');
    parts.forEach((_, i) => {
      const path = parts.slice(0, i);
      if (!get(object, path)) {
        set(result, parts, {});
      }
      if (i === parts.length - 1) {
        set(result, parts, expandAll(value));
      }
    });
  });

  return result;
}

function flattenAll(data, level = '') {
  const result = {};
  Object.keys(data).forEach(key => {
    if (typeof data[key] === 'object' && data[key]) {
      Object.assign(result, flattenAll(data[key], `${level}.${key}`));
    } else {
      result[`${level}.${key}`.replace(/^\./, '')] = data[key];
    }
  });
  return result;
}

export default function dotFlatten(object) {
  const expanded = expandAll(object);

  return flattenAll(expanded);
}
