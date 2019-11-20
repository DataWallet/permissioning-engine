import jsonwebtoken from 'jsonwebtoken';
import {Strategy as JwtStrategy, ExtractJwt} from 'passport-jwt';
import debug from 'debug';

import {gmFakePublicKey} from '@datawallet/common/utils/keys';

const log = debug('dashboard-server:strategies:jwt');

export const JWT_OPTIONS = {
  // TODO: Verify issuer dynamically: issuer: server.backendURL,
  algorithms: ['RS256'],
};

export function decodeJwt(jwt) {
  try {
    const decoded = jsonwebtoken.decode(jwt, JWT_OPTIONS);
    return Boolean(decoded);
  } catch (e) {
    log(e);
    return false;
  }
}

export default new JwtStrategy(
  {
    ...JWT_OPTIONS,
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKeyProvider: async (req, encodedJwtToken, done) => {
      // Here we will decode the companyId from the token and get the matching publicKey
      done(null, gmFakePublicKey);
    },
  },
  async function verify(jwtPayload, done) {
    try {
      // We could augment this user with the Cosmos information
      done(null, {
        userId: jwtPayload.sub,
        companyId: jwtPayload.iss,
        email: jwtPayload.email,
      });
    } catch (e) {
      done(e);
    }
  },
);
