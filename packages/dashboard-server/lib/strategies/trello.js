import jsonwebtoken from 'jsonwebtoken';
import OAuthStrategy from 'passport-oauth1';
import {server, passport} from '../config';
import {addProviderInfo} from '../models/user';

const {clientID, clientSecret} = passport.trello;

class TrelloStrategy extends OAuthStrategy {
  constructor(options, verify) {
    const opts = options || {};
    opts.requestTokenURL =
      opts.requestTokenURL || 'https://trello.com/1/OAuthGetRequestToken';
    opts.accessTokenURL =
      opts.accessTokenURL || 'https://trello.com/1/OAuthGetAccessToken';
    opts.userAuthorizationURL =
      opts.userAuthorizationURL || 'https://trello.com/1/OAuthAuthorizeToken';
    opts.sessionKey = opts.sessionKey || 'oauth:trello';

    super(opts, verify);

    this.name = 'trello';
    this.trelloParams = options.trelloParams || {};
  }

  userProfile(token, tokenSecret, params, done) {
    // eslint-disable-next-line no-underscore-dangle,no-unused-vars
    this._oauth.get(
      'https://trello.com/1/members/me',
      token,
      tokenSecret,
      // eslint-disable-next-line no-unused-vars
      (err, body, res) => {
        if (err) {
          done(err);
          return;
        }
        try {
          const json = JSON.parse(body);
          const profile = {
            provider: 'trello',
          };
          profile.id = json.id;
          profile.displayName = json.fullName;
          profile.emails = [
            {
              value: json.email,
              type: 'work',
            },
          ];
          // eslint-disable-next-line no-underscore-dangle
          profile._raw = body;
          // eslint-disable-next-line no-underscore-dangle
          profile._json = json;
          done(null, profile);
        } catch (e) {
          done(e);
        }
      },
    );
  }

  userAuthorizationParams(options = {}) {
    const params = {...this.trelloParams};
    if (options.scope) {
      params.scope = options.scope.join(',');
    }
    if (options.expiration) {
      params.expiration = options.expiration;
    }
    return params;
  }
}

const baseURL =
  process.env.NODE_ENV !== 'production'
    ? `http://localhost:${server.port}/auth/trello`
    : 'TODO';

export default new TrelloStrategy(
  {
    consumerKey: clientID,
    consumerSecret: clientSecret,
    callbackURL: `${baseURL}/callback`,
    trelloParams: {
      scope: 'read,write',
      name: 'Datawallet',
      expiration: 'never',
    },
    passReqToCallback: true,
  },
  async function verify(req, token, tokenSecret, profile, done) {
    try {
      const jwtPayload = jsonwebtoken.decode(req.session.token);
      await addProviderInfo(jwtPayload.sub, 'trello', {
        token,
        tokenSecret,
        // eslint-disable-next-line no-underscore-dangle
        profile: profile._json,
      });
      delete req.session.token;
      done(null, profile);
    } catch (e) {
      done(e);
    }
  },
);
