export default function wrapRoute(routeMiddleware) {
  return async (req, res, next) => {
    try {
      await routeMiddleware(req, res, next);
    } catch (err) {
      res.json({
        err,
        code: 500,
      });
    }
  };
}
