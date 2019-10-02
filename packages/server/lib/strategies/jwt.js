import jsonwebtoken from 'jsonwebtoken';
import {Strategy as JwtStrategy, ExtractJwt} from 'passport-jwt';
import debug from 'debug';
import {getOrGenerateWallet} from '../services/cosmos/wallets';

const log = debug('dashboard-server:strategies:jwt');

const gmFakePublicKey = `-----BEGIN PUBLIC KEY-----
MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAldvDMoTgjj8jmccakEAZ
oJjdY+PzRqyc8TrVj/0RdU9HQqPdsVOZcEmIWgcQnmalV/0cG/C/3c2aWE1mmMTL
eAE8Fe52OEQIAltEWRnWWG1/0nagG8C59P24vXlMN2k6k4iLcen8jux58AeGPuX+
rpnBLVOB3zpa+VMQ2HKMuJSgNEsTLRja5UZa3NeftOGsNcmpHQI4ahFsljDLff5m
ZhSs1FmjMde+88ucKzWJ4rOvmS8E1Ufwq5Trz0PXgS3SHGuGhtmAQTWrv5kx03Hv
epZgwItXUQxeY/2AhvmsUxiJ9GH7XRIxHqRewCc9SZ1mnssqManB1mnsRfAaq/Um
9bu+a+F8v11jkaSXVrRHYtvgf3dR4JFiZi2HzWfcA18L8Bm76fJWXq8RG64S3VKo
bab17F4ZrmKU2yky7W5jfY/L9iKlOaUHL6wb7iFHm2Qcm4VPSlfSdutm7YzVdNL8
WDP5/7TI/wkc188RgZn6lUqgwwwF1fAyer4gJTBLhXoGGcIpOGe/63zNy3FFbou6
G2cD41luRoO0jM20MUOFuL6rcTz+hQymteGQrG0XVnuRe3eZbIf+8PzpLl7Rt/sB
hht5qKMhpIXZyDGv1cQDNvanzvV7ko8kWJEhCp4q0rc2jDOE/cqTsyvmpmI1ZGXV
0hgg3icvYa35UfKhipNr/1ECAwEAAQ==
-----END PUBLIC KEY-----`;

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
        companyId: jwtPayload.aud,
        wallet: await getOrGenerateWallet(jwtPayload.sub),
      });
    } catch (e) {
      done(e);
    }
  },
);
