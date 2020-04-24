/* eslint-disable consistent-return */
import * as R from 'ramda';
import isObject from 'lodash/isObject';
import {
  EDITED,
  ADDED,
  UNCHANGED,
  DELETED,
} from '@datawallet/constants/diff-types';

const compareValues = (value1, value2) => {
  if (value1 === value2) {
    return UNCHANGED;
  }
  if (value1 === undefined || value2 === undefined) {
    return undefined;
  }
  return EDITED;
};
const deepDiffMapper = (obj1, obj2) => {
  if (!isObject(obj1) || !isObject(obj2)) {
    const type = compareValues(obj1, obj2);
    if (type === undefined) return;
    return {
      type,
      newData: obj2,
      previousData: obj1,
    };
  }

  if (Array.isArray(obj1) || Array.isArray(obj2)) {
    const lenDiff = obj1.length !== obj2.length;
    const diff = R.difference(obj1, obj2);
    const type = lenDiff || diff.length > 0 ? EDITED : UNCHANGED;
    return {
      type,
      newData: obj2,
      previousData: obj1,
    };
  }

  const diff = {};
  Object.keys(obj1).forEach(key => {
    const value2 = obj2[key];
    diff[key] = deepDiffMapper(obj1[key], value2);
  });
  Object.keys(obj2).forEach(key => {
    if (diff[key] !== undefined) {
      return;
    }
    diff[key] = deepDiffMapper(undefined, obj2[key]);
  });

  const edited = x => R.any(d => x[d] && x[d].type === EDITED)(R.keys(diff));
  return {type: edited(diff) ? EDITED : UNCHANGED, ...diff};
};

const diffObjectMap = (type, obj1) => {
  return (obj =>
    R.pipe(
      R.keys,
      R.map(key => ({[key]: {newData: obj[key]}})),
      R.mergeAll,
    )(obj))(obj1);
};
export function genericDiff(sortedFirstArr, sortedSecondArr = []) {
  const diff = sortedSecondArr.map((obj1, index) => {
    const obj2 = sortedFirstArr.find(a => a.id === obj1.id);
    const idx = sortedFirstArr.findIndex(a => a.id === obj1.id);
    const displayOrderDiff = {
      type: UNCHANGED,
      newData: idx + 1,
      previousData: index + 1,
    };
    if (idx !== index) {
      displayOrderDiff.type = EDITED;
    }
    const deepDiff = deepDiffMapper(obj1, obj2);
    if (!deepDiff) {
      return {type: UNCHANGED, newData: obj1, previousData: obj1};
    }

    if (displayOrderDiff.type === EDITED) {
      deepDiff.type = EDITED;
    }
    return {
      displayOrderDiff,
      ...deepDiff,
    };
  });

  const addedArr = R.differenceWith(
    (x, y) => x.id === y.id,
    sortedFirstArr,
    sortedSecondArr,
  );
  const addedDiff = addedArr.map(d => ({
    type: ADDED,
    ...diffObjectMap(ADDED, d, {}),
  }));
  const deletedArr = R.differenceWith(
    (x, y) => x.id === y.id,
    sortedSecondArr,
    sortedFirstArr,
  );
  const deletedDiff = deletedArr.map(d => ({
    type: DELETED,
    ...diffObjectMap(DELETED, d, {}),
  }));

  diff.push(...addedDiff, ...deletedDiff);
  const formattedDiff = R.filter(x => x && x.type !== UNCHANGED);
  return formattedDiff(diff);
}

export function objectDiff({prevObject, object}) {
  if (!R.equals(prevObject, object)) {
    return {
      type: 'EDITED',
      original: prevObject,
      edit: object,
    };
  }
  return {};
}
