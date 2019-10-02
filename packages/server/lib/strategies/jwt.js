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

// eslint-disable-next-line no-unused-vars
const gmFakePrivateKey = `-----BEGIN RSA PRIVATE KEY-----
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
-----END RSA PRIVATE KEY-----`;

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
