/* eslint-disable no-console */

export function log(...args) {
  console.log(`%c[DW]:`, 'font-weight: 700;', ...args);
}

export function warn(...args) {
  console.warn(`%c[DW]:`, 'font-weight: 700;', ...args);
}

export function error(...args) {
  console.error(`%c[DW]:`, 'font-weight: 700;', ...args);
}

export function info(...args) {
  console.info(`%c[DW]:`, 'font-weight: 700;', ...args);
}
