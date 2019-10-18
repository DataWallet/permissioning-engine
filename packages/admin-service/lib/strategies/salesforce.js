import {Strategy as SalesforceStrategy} from 'passport-forcedotcom';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {passport} from '../config';
import {addProviderInfo} from '../models/user';
import {setupWebhook} from '../providers/salesforce/webhook';
import {verifyJWT} from './jwt';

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
      const jwtPayload = verifyJWT(req.session.token, {ignoreExpiration: true});
      const {sub: userId, aud: companyId} = jwtPayload;
      const accessToken = payload.params.access_token;
      // NOTE: do we need to keep the idToken ?
      // const idToken = payload.params.id_token

      await addProviderInfo({
        id: userId,
        provider: 'salesforce',
        accessToken,
        refreshToken,
      });

      await setupWebhook(companyId);

      delete req.session.token;

      done(null, profile);
    } catch (e) {
      done(e);
    }
  },
);
