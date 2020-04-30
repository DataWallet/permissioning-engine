export default function wrapRoute(routeMiddleware) {
  return async (req, res, next) => {
    try {
      await routeMiddleware(req, res, next);
    } catch (err) {
      console.log(err); // eslint-disable-line no-console
      res.status(500).json({
        err,
        code: 500,
      });
    }
  };
}
