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
  },
  async function verify(req, accessToken, profile, done) {
    try {
      await addProviderInfo({email: profile.email}, 'atlassian', {
        accessToken,
        profile,
      });
      done(null, profile);
    } catch (e) {
      done(e);
    }
  },
);
