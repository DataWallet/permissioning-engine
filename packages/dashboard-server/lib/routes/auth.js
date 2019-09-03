import {Router} from 'express';
import passport from 'passport';

import * as strategies from '../strategies';
import {createJWT, isValidJWT} from '../strategies/jwt';
import {server} from '../config';
import {createUser, findUser, verifyPassword} from '../models/user';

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
        if (!(await isValidJWT(req.query.token))) {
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
  const {email, password, companyId} = req.body;
  try {
    await createUser({email, password, companyId});
    res.status(204).send();
  } catch (err) {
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

  if (!(await verifyPassword(user.password, password))) {
    res.status(401).json({code: 401, error: `Wrong password or email`});
    return;
  }

  // eslint-disable-next-line no-underscore-dangle
  res.status(201).json(createJWT(user._id, user.companyId));
});

export default router;
