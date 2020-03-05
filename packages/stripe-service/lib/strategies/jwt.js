import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {Strategy as JwtStrategy, ExtractJwt} from 'passport-jwt';
import fetch from 'node-fetch';
import cache from 'memory-cache';

const HOUR = 60 * 60 * 1000;

export const CACHE_KEY = 'stripe-service/public-keys';

// https://github.com/auth0/node-jsonwebtoken#algorithms-supported
export const SUPPORTED_ALGORITHMS = [
  'HS256',
  'HS384',
  'HS512',
  'RS256',
  'RS384',
  'RS512',
  'PS256',
  'PS384',
  'PS512',
  'ES256',
  'ES384',
  'ES512',
  // 'none', insecure !!!
];

export const JWT_OPTIONS = {
  issuer: ADMIN_SERVICE_URL,
  async secretOrKeyProvider(request, rawJwtToken, done) {
    let publicKeys = cache.get(CACHE_KEY);
    if (!publicKeys) {
      publicKeys = await fetch(`${ADMIN_SERVICE_URL}/auth/certs`).then(x =>
        x.json(),
      );
      cache.put(CACHE_KEY, publicKeys, 1 * HOUR);
    }

    for (let i = 0; i < publicKeys.length; i += 1) {
      try {
        const {pub, alg} = publicKeys[i];
        const headerStr = Buffer.from(
          rawJwtToken.split('.')[0],
          'base64',
        ).toString('utf-8');
        const header = JSON.parse(headerStr);

        if (SUPPORTED_ALGORITHMS.includes(alg) && alg === header.alg) {
          done(null, pub);
          return;
        }
      } catch (e) {
        done(e);
      }

      return;
    }

    done(new Error('Couldnt find a valid public key to validate JWT'));
  },
};

export default new JwtStrategy(
  {
    ...JWT_OPTIONS,
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  },
  async function verify(jwtPayload, done) {
    try {
      done(null, {
        id: jwtPayload.sub,
        companyId: jwtPayload.aud,
      });
    } catch (e) {
      done(e);
    }
  },
);
