import jsonwebtoken from 'jsonwebtoken';
import {Strategy as SalesforceStrategy} from 'passport-forcedotcom';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {passport} from '../config';
import {addProviderInfo} from '../models/user';
import {setupWebhook} from '../providers/salesforce/webhook';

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
      const id = jwtPayload.sub;
      const accessToken = payload.params.access_token;
      // NOTE: do we need to keep the idToken ?
      // const idToken = payload.params.id_token

      await addProviderInfo({
        id,
        provider: 'salesforce',
        accessToken,
        refreshToken,
      });

      await setupWebhook(id);

      delete req.session.token;

      done(null, profile);
    } catch (e) {
      done(e);
    }
  },
);
