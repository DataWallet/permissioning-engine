export default function wrapRoute(routeMiddleware) {
  return async (req, res, next) => {
    try {
      await routeMiddleware(req, res, next);
    } catch (err) {
      next(err);
    }
  };
}
