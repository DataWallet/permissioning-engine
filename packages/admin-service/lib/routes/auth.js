import {Router} from 'express';
import passport from 'passport';
import debugConfig from 'debug';

import * as strategies from '../strategies';
import {createJWT, verifyJWT} from '../strategies/jwt';
import {server, passport as passportConfig} from '../config';
import {createUser, findUser, verifyPassword} from '../models/user';

const debug = debugConfig('admin-service:routes:auth');

const router = Router();

Object.keys(strategies)
  .filter(strategyName => strategyName !== 'local-jwt')
  .forEach(strategyName => {
    router.get(
      `/${strategyName}`,
      async (req, res, next) => {
        if (!req.query.token) {
          next(new Error('Unauthorized'));
          return;
        }
        if (!(await verifyJWT(req.query.token))) {
          next(new Error('Unauthorized'));
          return;
        }
        req.session.token = req.query.token;
        next();
      },
      passport.authenticate(strategyName, {session: true}),
      // eslint-disable-next-line no-unused-vars
      (req, res) => {
        // The request will be redirected to the Atlassian app for authentication, so this
        // function will not be called.
      },
    );

    router.get(
      `/${strategyName}/callback`,
      passport.authenticate(strategyName, {
        session: true,
        failureRedirect: server.frontendURL,
      }),
      (req, res) => {
        res.redirect(`${server.frontendURL}/integrations/${strategyName}`);
      },
    );
  });

router.post('/register', async (req, res) => {
  try {
    await createUser(req.body);
    res.status(204).send();
  } catch (err) {
    debug(err);
    res.status(500).json({code: 500, error: err.message});
  }
});

router.post('/login', async (req, res) => {
  const {email, password} = req.body;
  const user = await findUser({email});

  if (!user) {
    res.status(401).json({code: 401, error: `Wrong password or email`});
    return;
  }

  if (user.confirmToken) {
    res.status(401).json({
      code: 401,
      error: `You must confirm your email in order to login`,
    });
    return;
  }

  if (!(await verifyPassword(user.password, password))) {
    res.status(401).json({code: 401, error: `Wrong password or email`});
    return;
  }

  // eslint-disable-next-line no-underscore-dangle
  res.status(201).json(createJWT(user.id, user.companyId));
});

router.get('/certs', async (req, res) => {
  res.status(200).json([
    {
      pub: passportConfig.jwt.publicKey.toString(),
      alg: 'ES512',
    },
  ]);
});

export default router;
