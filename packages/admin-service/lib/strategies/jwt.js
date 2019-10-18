import jsonwebtoken from 'jsonwebtoken';
import {Strategy as JwtStrategy, ExtractJwt} from 'passport-jwt';
import debug from 'debug';
import {passport, server} from '../config';
import {findUser} from '../models/user';

const log = debug('admin-service:strategies:jwt');

const {publicKey, privateKey} = passport.jwt;

export const JWT_OPTIONS = {
  secretOrKey: publicKey,
  issuer: server.backendURL,
  algorithms: ['ES512'],
};

export function createJWT(userId, companyId) {
  const jwt = jsonwebtoken.sign(
    {
      sub: userId,
    },
    privateKey,
    {
      issuer: JWT_OPTIONS.issuer,
      algorithm: JWT_OPTIONS.algorithms[0],
      audience: companyId,
    },
  );

  return jwt;
}

/**
 *
 * @param {string} jwt
 * @param {{ignoreExpiration?: boolean}=} param1
 * @returns {{
 * iss: string
 * aud: string
 * sub: string
 * iat: number
 * }}
 */
export function verifyJWT(jwt, {ignoreExpiration = false} = {}) {
  try {
    const decoded = jsonwebtoken.verify(jwt, JWT_OPTIONS.secretOrKey, {
      ...JWT_OPTIONS,
      ignoreExpiration,
    });
    return decoded;
  } catch (e) {
    log(e);
    return null;
  }
}

export default new JwtStrategy(
  {
    ...JWT_OPTIONS,
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  },
  async function verify(jwtPayload, done) {
    try {
      const user = await findUser({id: jwtPayload.sub});
      if (user.companyId !== jwtPayload.aud) {
        throw new Error('Invalid audience');
      }
      // eslint-disable-next-line no-underscore-dangle
      done(null, user);
    } catch (e) {
      done(e);
    }
  },
);
