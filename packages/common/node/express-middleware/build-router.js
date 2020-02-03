import debugConfig from 'debug';
import {Router} from 'express';
import {isProduction} from '@datawallet/constants/environment';
import wrapRoute from './wrap-route';

const debug = debugConfig(''); // todo: not sure if we should inject error handler

// NOTE: This function does not use `next` but it's mandatory in express
// error-handling functions have four arguments instead of three: (err, req, res, next).
// See https://expressjs.com/en/guide/error-handling.html#writing-error-handlers
// for more information
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  let code = 500;
  let msg = {error: 'Internal Server Error', status: code};

  if (!isProduction) {
    msg.error = err.message;
  }

  if (err.name !== 'NotFoundError') {
    debug(err);
  }

  switch (err.name) {
    case 'UnauthorizedError':
      code = err.status;
      msg = err.inner;
      break;
    case 'ForbiddenError':
    case 'BadRequestError':
    case 'UnauthorizedAccessError':
    case 'NotFoundError':
    case 'PaymentRequiredError':
      code = err.status;
      msg = err;
      break;
    default:
      break;
  }
  return res.status(code).json(msg);
};

const isSecure = (nonSecureRoutes, path, method) =>
  !nonSecureRoutes ||
  !nonSecureRoutes[path] ||
  nonSecureRoutes[path].indexOf(method) === -1;

const createRoute = (
  rootRouter,
  defaultSecurityMiddlewares,
  routeObject,
  prefix,
  base = '',
) => {
  const subRouter = Router();
  const topLevelRoute = routeObject[prefix];

  if (!topLevelRoute.routes) {
    Object.keys(topLevelRoute).forEach(routePrefix => {
      createRoute(
        rootRouter,
        defaultSecurityMiddlewares,
        topLevelRoute,
        routePrefix,
        prefix,
      );
    });
    return;
  }

  Object.keys(topLevelRoute.routes).forEach(route => {
    const handlers = Array.isArray(topLevelRoute.routes)
      ? topLevelRoute.routes[route]
      : [topLevelRoute.routes[route]];

    const asyncHandlers = handlers.map(wrapRoute);
    const [method, path] = route.split(' ');

    if (topLevelRoute.additionalMiddlewares) {
      asyncHandlers.unshift(...topLevelRoute.additionalMiddlewares);
    }

    if (isSecure(topLevelRoute.nonSecure, path, method)) {
      if (topLevelRoute.additionalSecurityMiddlewares) {
        asyncHandlers.unshift(...topLevelRoute.additionalSecurityMiddlewares);
      }

      asyncHandlers.unshift(...defaultSecurityMiddlewares);
    }

    subRouter[method.toLowerCase()](path, asyncHandlers);
  });
  rootRouter.use(base + prefix, subRouter);
  rootRouter.use(errorHandler);
};

/**
 *
 * @typedef {'GET'|'POST'|'HEAD'|'PUT'|'DELETE'|'OPTIONS'} Method
 * @typedef {(req, res) => Promise<any>} AsyncHandler - non-wrapped express handler
 * @typedef {{[x: string]: Method[]}} NonSecureRoutes - where string like `/`, `/users`, `/users/:id`
 * @typedef {{[x: string]: AsyncHandler}} Routes - where string like `GET /`, `DELETE /users`, `PUT /users/:id`
 * @typedef {{nonSecure?: NonSecureRoutes, routes: Routes}} Config
 * @param {{[x: string]: Config}} routes - where string like `/`, `/users`, `/users/:id`
 * @param {any[]=} defaultSecurityMiddlewares
 */
export default function buildRouter(routes, defaultSecurityMiddlewares = []) {
  const rootRouter = Router();

  Object.keys(routes).forEach(path =>
    createRoute(rootRouter, defaultSecurityMiddlewares, routes, path),
  );

  return rootRouter;
}
