import jsonwebtoken from 'jsonwebtoken';
import {Strategy as HubspotStrategy} from 'passport-hubspot-oauth2';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {passport} from '../config';
import {addProviderInfo} from '../models/user';

const {clientID, clientSecret} = passport.hubspot;

const baseURL = `${ADMIN_SERVICE_URL}/auth/hubspot`;

const hubspotStrategy = new HubspotStrategy(
  {
    clientID,
    clientSecret,
    callbackURL: `${baseURL}/callback`,
    scope: ['contacts', 'oauth', 'hubdb', 'tickets'],
  },
  async function verify(req, accessToken, refreshToken, profile, done) {
    try {
      const jwtPayload = jsonwebtoken.decode(req.session.token);
      await addProviderInfo({
        id: jwtPayload.sub,
        provider: 'hubspot',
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

// monkey patch default hubspot strategy behavior for passReqToCallback as the npm package disables it internally
hubspotStrategy._passReqToCallback = true; // eslint-disable-line no-underscore-dangle

export default hubspotStrategy;
