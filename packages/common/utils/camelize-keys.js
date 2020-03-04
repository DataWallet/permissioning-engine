import mapKeys from 'lodash/mapKeys';
import camelCase from 'lodash/camelCase';

const camelizeKeys = obj => mapKeys(obj, (_v, k) => camelCase(k));

export default camelizeKeys;
