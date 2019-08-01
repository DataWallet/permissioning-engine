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
  },
  async function verify(req, accessToken, refreshToken, profile, done) {
    try {
      await addProviderInfo({email: profile.emails[0].value}, 'salesforce', {
        accessToken,
        refreshToken,
        profile,
      });
      done(null, profile);
    } catch (e) {
      done(e);
    }
  },
);
