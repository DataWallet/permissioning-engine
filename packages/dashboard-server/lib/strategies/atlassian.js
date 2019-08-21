import jsonwebtoken from 'jsonwebtoken';
import AtlassianStrategy from 'passport-atlassian-oauth2';
import {server, passport} from '../config';
import {addProviderInfo} from '../models/user';

const {clientID, clientSecret} = passport.atlassian;

const baseURL =
  process.env.NODE_ENV !== 'production'
    ? `http://localhost:${server.port}/auth/atlassian`
    : 'TODO';

export default new AtlassianStrategy(
  {
    clientID,
    clientSecret,
    callbackURL: `${baseURL}/callback`,
    scope: [
      'offline_access',
      'read:servicedesk-request',
      'write:servicedesk-request',
      'read:jira-user',
    ],
    passReqToCallback: true,
  },
  async function verify(req, accessToken, refreshToken, profile, done) {
    try {
      const jwtPayload = jsonwebtoken.decode(req.session.token);
      await addProviderInfo(jwtPayload.sub, 'atlassian', {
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
