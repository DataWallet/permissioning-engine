/* eslint-disable no-underscore-dangle */
import methods from './sdk';

const previousSDKInstance =
  typeof window !== 'undefined' ? window._dwSDK : null;

function push([methodName, ...args]) {
  if (methods[methodName]) {
    return methods[methodName](...args);
  }

  return null;
}

if (Array.isArray(previousSDKInstance) || !previousSDKInstance) {
  const previousCalls = previousSDKInstance && previousSDKInstance.slice();

  if (previousCalls && previousCalls.length) {
    while (previousCalls.length) {
      const call = previousCalls.shift();
      push(call);
    }
  }
}

export {push};
export default {push};
