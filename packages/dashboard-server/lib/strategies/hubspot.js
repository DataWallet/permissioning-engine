import jsonwebtoken from 'jsonwebtoken';
import {Strategy as HubspotStrategy} from 'passport-hubspot-oauth2';
import {DASHBOARD_BACK_END_URL} from '@datawallet/constants/urls';
import {passport} from '../config';
import {addProviderInfo} from '../models/user';

const {clientID, clientSecret} = passport.hubspot;

const baseURL = `${DASHBOARD_BACK_END_URL}/auth/hubspot`;

export default new HubspotStrategy(
  {
    clientID,
    clientSecret,
    callbackURL: `${baseURL}/callback`,
    scope: ['contacts', 'oauth', 'hubdb', 'tickets'],
    passReqToCallback: true,
  },
  async function verify(req, accessToken, refreshToken, profile, done) {
    try {
      console.log(req.session);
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
