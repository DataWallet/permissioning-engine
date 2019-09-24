import jsonwebtoken from 'jsonwebtoken';
import AtlassianStrategy from 'passport-atlassian-oauth2';
import {DASHBOARD_BACK_END_URL} from '@datawallet/constants/urls';
import {passport} from '../config';
import {addProviderInfo} from '../models/user';

const {clientID, clientSecret} = passport.atlassian;

const baseURL = `${DASHBOARD_BACK_END_URL}/auth/atlassian`;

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
      await addProviderInfo({
        id: jwtPayload.sub,
        provider: 'atlassian',
        accessToken,
        refreshToken,
      });
      delete req.session.token;
      done(null, profile);
    } catch (e) {
      done(e);
    }
  },
);
