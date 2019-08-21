import jsonwebtoken from 'jsonwebtoken';
import {Strategy as SalesforceStrategy} from 'passport-forcedotcom';
import {server, passport} from '../config';
import {addProviderInfo} from '../models/user';

const {clientID, clientSecret} = passport.salesforce;

const baseURL =
  process.env.NODE_ENV !== 'production'
    ? `http://localhost:${server.port}/auth/salesforce`
    : 'TODO';

export default new SalesforceStrategy(
  {
    clientID,
    clientSecret,
    callbackURL: `${baseURL}/callback`,
    scope: [
      'offline_access',
      'id',
      'profile',
      'email',
      'api',
      'refresh_token',
      'openid',
    ],
    passReqToCallback: true,
  },
  async function verify(req, accessToken, refreshToken, profile, done) {
    try {
      const jwtPayload = jsonwebtoken.decode(req.session.token);
      await addProviderInfo(jwtPayload.sub, 'salesforce', {
        accessToken,
        refreshToken,
        profile: profile._json, // eslint-disable-line no-underscore-dangle
      });
      delete req.session.token;
      done(null, profile);
    } catch (e) {
      done(e);
    }
  },
);
