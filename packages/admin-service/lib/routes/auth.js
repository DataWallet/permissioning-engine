import {Router} from 'express';
import passport from 'passport';
import debugConfig from 'debug';
import isAfter from 'date-fns/isAfter';
import {isUUID} from 'validator';

import {DASHBOARD_FRONT_END_URL} from '@datawallet/constants/urls';
import * as strategies from '../strategies';
import {createJWT, verifyJWT} from '../strategies/jwt';
import {server, passport as passportConfig} from '../config';
import {
  createUser,
  findUser,
  verifyPassword,
  requestPasswordResetToken,
  resetPassword,
} from '../models/user';
import sendEmail from '../services/email';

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

// TODO -> join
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

router.post('/forgot', async (req, res) => {
  const {email} = req.body;
  const user = await findUser({email});

  if (!user) {
    res.status(204).send();
    return;
  }
  if (user.resetPwdToken && isAfter(new Date(user.resetPwdExp), new Date())) {
    // prevent spam 🥓 ?
    res.status(401).json({
      code: 401,
      error: `You already requested a password reset less than 24 hours ago. Please check your inbox (including the spam folder).`,
    });
    return;
  }

  const {resetPwdToken} = await requestPasswordResetToken(user.id);
  await sendEmail({
    userId: user.id,
    to: user.email,
    type: 'RESET_PASSWORD',
    template: 'reset-password',
    variables: {
      resetLink: `${DASHBOARD_FRONT_END_URL}/reset/${resetPwdToken}`,
    },
  });

  res.status(204).send();
});

router.post('/reset', async (req, res) => {
  const {password, token} = req.body;

  if (!password || typeof password !== 'string') {
    res.status(401).json({code: 401, error: `A new assword is required`});
    return;
  }
  if (!token || typeof token !== 'string' || !isUUID(token, '4')) {
    res.status(401).json({code: 401, error: `A valid reset token is required`});
    return;
  }

  const user = await findUser({resetPwdToken: token});

  if (!user) {
    res.status(404).json({
      code: 404,
      error: `No user found with that token, did you already reset your password?`,
    });
    return;
  }
  if (isAfter(new Date(), new Date(user.resetPwdExp))) {
    res.status(404).json({
      code: 404,
      error: `This code has expired.`,
    });
    return;
  }

  await resetPassword(user.id, password);
  res.status(204).send();
});

router.get('/email/:resetToken', async (req, res) => {
  const {resetToken} = req.params;
  if (
    !resetToken ||
    typeof resetToken !== 'string' ||
    !isUUID(resetToken, '4')
  ) {
    res.status(401).json({code: 401, error: `A valid reset token is required`});
    return;
  }

  const user = await findUser({resetPwdToken: resetToken});
  if (!user) {
    res.status(404).json({
      code: 404,
      error: `No user found with that token, did you already reset your password?`,
    });
    return;
  }

  res.json(user.email);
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
