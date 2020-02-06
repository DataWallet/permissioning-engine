/* eslint-disable no-underscore-dangle */
import methods from './sdk';

const previousSDKInstance =
  typeof window !== 'undefined' ? window._dwSDK : null;

const dwSDK = {
  push([methodName, ...args]) {
    if (methods[methodName]) {
      methods[methodName](...args);
    }
  },
};

if (Array.isArray(previousSDKInstance) || !previousSDKInstance) {
  const previousCalls = previousSDKInstance && previousSDKInstance.slice();

  if (previousCalls && previousCalls.length) {
    while (previousCalls.length) {
      const call = previousCalls.shift();
      dwSDK.push(call);
    }
  }
}

export default dwSDK;
