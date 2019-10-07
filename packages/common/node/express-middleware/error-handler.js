import {isProduction} from '@datawallet/constants/environment';

// NOTE: This function does not use `next` but it's mandatory in express
// error-handling functions have four arguments instead of three: (err, req, res, next).
// See https://expressjs.com/en/guide/error-handling.html#writing-error-handlers
// for more information
export default function errorHandler(logger) {
  // eslint-disable-next-line no-unused-vars
  return (err, req, res, next) => {
    const code = err.code || 500;
    const msg = {error: 'Internal Server Error', status: code};
    if (!isProduction) {
      msg.error = err.message;
    }

    if (logger) {
      logger(err);
    }
    return res.status(code).json(msg);
  };
}
