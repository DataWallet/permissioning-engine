import passport from 'passport';

export default function jwtAuthenticate(req, res, next) {
  passport.authenticate('jwt', {session: false}, (err, user) => {
    if (err || !user) {
      res.status(403).json({
        code: 403,
        error: err ? err.message : 'No authorization found',
      });
      return;
    }
    req.user = user;
    next();
  })(req, res, next);
}
