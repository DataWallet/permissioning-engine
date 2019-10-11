import jsonwebtoken from 'jsonwebtoken';
import {Strategy as SalesforceStrategy} from 'passport-forcedotcom';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {passport} from '../config';
import {addProviderInfo} from '../models/user';

const {clientID, clientSecret} = passport.salesforce;

const baseURL = `${ADMIN_SERVICE_URL}/auth/salesforce`;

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
  async function verify(req, payload, refreshToken, profile, done) {
    try {
      const jwtPayload = jsonwebtoken.decode(req.session.token);
      // NOTE: do we need to keep the idToken ?
      // const idToken = payload.params.id_token
      const accessToken = payload.params.access_token;
      await addProviderInfo({
        id: jwtPayload.sub,
        provider: 'salesforce',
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
