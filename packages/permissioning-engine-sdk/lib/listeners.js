const listeners = {};

/**
 * @typedef {'cookie-accept'|'cookie-deny'|'cookie-dismiss'} EventName
 * @param {EventName} eventName
 * @param {(...args: any[]) => any} newListener
 */
function on(eventName, newListener) {
  listeners[eventName] = listeners[eventName] || [];
  listeners[eventName].push(newListener);
}

/**
 *
 * @param {EventName} eventName
 * @param {(...args: any[]) => any} listener
 */
function off(eventName, listener = null) {
  if (!listener) {
    listeners[eventName] = [];
  }
  listeners[eventName] = (listeners[eventName] || []).filter(
    l => l !== listener,
  );
}

export {on, off};
