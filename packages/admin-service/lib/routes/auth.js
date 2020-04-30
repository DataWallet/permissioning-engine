import {Router} from 'express';
import passport from 'passport';
import isAfter from 'date-fns/isAfter';
import isUUID from 'validator/lib/isUUID';

import {
  DASHBOARD_FRONT_END_URL,
  NO_ACCOUNT_FRONT_END_URL,
  DOMAIN,
} from '@datawallet/constants/urls';
import {PERMISSION_DRAFT_DEPLOY} from '@datawallet/common/utils/admin-dashboard-roles';
import {send} from '@datawallet/bus-stop';
import {NewCompanyVerified} from '@datawallet/bus-stop/lib/messages/company';
import {ChangeCanDeployDraft} from '@datawallet/bus-stop/lib/messages/roles';
import {withTransaction} from '@datawallet/common/node/postgres/query';

import sendEvent, {EVENTS} from '../utils/send-event';
import * as strategies from '../strategies';
import {createJWT, verifyJWT} from '../strategies/jwt';
import {server, passport as passportConfig} from '../config';
import {
  findUser,
  verifyPassword,
  requestPasswordResetToken,
  updateUser,
} from '../models/user';
import sendEmail from '../services/email';
import {EMAIL_TYPES} from '../models/user-emails-sent';
import {
  findByUserId,
  countUsersById as countUsersByCompanyId,
} from '../models/company';
import {getPermissionsByUserId} from '../models/permissions';
import {activateTokenForUser} from '../models/activation-token';

const router = Router();

Object.keys(strategies)
  .filter(strategyName => strategyName !== 'local-jwt')
  .forEach(strategyName => {
    router.get(
      `/:integrationType/${strategyName}`,
      async (req, res, next) => {
        if (!req.query.token) {
          next(new Error('Unauthorized'));
          return;
        }
        if (!req.params.integrationType) {
          next(new Error('Unauthorized'));
          return;
        }
        if (!(await verifyJWT(req.query.token))) {
          next(new Error('Unauthorized'));
          return;
        }
        req.session.token = req.query.token;
        req.session.integrationType = req.params.integrationType;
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
        const {integrationType} = req.session;
        req.session.destroy(() => {
          // noop
        });
        res.redirect(
          `${server.frontendURL}/settings/integrations/${integrationType}/${strategyName}`,
        );
      },
    );
  });

router.post('/login', async (req, res) => {
  const {email, password} = req.body;
  const user = await findUser({email});

  if (!user) {
    res.status(401).json({code: 401, error: `Wrong password or email`});
    return;
  }

  if (!user.activatedAt) {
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

  sendEvent(EVENTS.user_login, {
    userId: user.id,
  });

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
    type: 'RESET_PASSWORD',
    subject: 'Password reset',
    data: {
      resetUrl: `${DASHBOARD_FRONT_END_URL}/reset/${resetPwdToken}`,
      name: user.name,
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
  await withTransaction(query =>
    Promise.all([
      activateTokenForUser(user.id, query),
      updateUser(user.id, {
        password,
        resetPwdToken: null,
        resetPwdExp: null,
      }),
    ]),
  );

  // user was never confirmed before via /join
  if (!user.activatedAt) {
    const {permissions} = await getPermissionsByUserId(user.id);
    const hasPermissionToDeploy = permissions.includes(PERMISSION_DRAFT_DEPLOY);
    await send(
      ChangeCanDeployDraft.serialize({
        userId: user.id,
        permission: hasPermissionToDeploy,
        companyId: user.companyId,
        correlationId: req.traceId,
      }),
    );
  }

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

router.get('/info/:confirmToken', async (req, res) => {
  const {confirmToken} = req.params;
  if (
    !confirmToken ||
    typeof confirmToken !== 'string' ||
    !isUUID(confirmToken, '4')
  ) {
    res
      .status(401)
      .json({code: 401, error: `A valid invite token is required`});
    return;
  }

  const user = await findUser({confirmToken});
  if (!user || user.activatedAt) {
    res.status(404).json({
      code: 404,
      error: `No user found with that token, did you already create an account with that token?`,
    });
    return;
  }

  const company = await findByUserId(user.id);
  res.json({
    email: user.email,
    companyName: company.name,
    name: user.name,
    registrationInitialIntent: user.registrationInitialIntent,
    registrationInitialTier: user.registrationInitialTier,
  });
});

router.post('/join', async (req, res) => {
  const {token, password, name} = req.body;

  if (!name || typeof name !== 'string') {
    res.status(401).json({code: 401, error: 'Name is required'});
    return;
  }
  if (!password || typeof password !== 'string') {
    res.status(401).json({code: 401, error: 'Password is required'});
    return;
  }
  if (!token || typeof token !== 'string' || !isUUID(token, '4')) {
    res
      .status(401)
      .json({code: 401, error: `A valid invite token is required`});
    return;
  }

  const user = await findUser({confirmToken: token});
  if (!user) {
    res.status(404).json({
      code: 404,
      error: `No user found with that token, did you already create an account with that token?`,
    });
    return;
  }

  await updateUser(user.id, {
    password,
    name,
  });
  await activateTokenForUser(user.id);

  const isFirstUser = (await countUsersByCompanyId(user.companyId)) === 1;
  let sendNewCompanyVerifiedPromise = Promise.resolve();
  let sendEmailPromise = Promise.resolve();
  if (isFirstUser) {
    // user has just registered a company
    const company = await findByUserId(user.id);
    sendNewCompanyVerifiedPromise = send(
      NewCompanyVerified.serialize({
        id: user.companyId,
        email: user.email,
        userName: user.name,
        companyName: company.name,
        correlationId: req.traceId,
      }),
    );

    const doNotSellFlowUrl = `${NO_ACCOUNT_FRONT_END_URL}/sale?cid=${user.companyId}`;
    const dsrFlowUrl = `${NO_ACCOUNT_FRONT_END_URL}?cid=${user.companyId}`;

    sendEmailPromise = sendEmail({
      userId: user.id,
      type: EMAIL_TYPES.NEW_COMPANY,
      subject: `Getting started with your ${company.name} datawallet`,
      data: {
        doNotSellFlowUrl,
        dsrFlowUrl,
        name,
        companyName: company.name,
        adminDashboardUrl: DASHBOARD_FRONT_END_URL,
        companyId: user.companyId,
        domain: DOMAIN,
      },
    });
  }

  const {permissions} = await getPermissionsByUserId(user.id);
  const hasPermissionToDeploy = permissions.includes(PERMISSION_DRAFT_DEPLOY);
  await Promise.all([
    sendNewCompanyVerifiedPromise,
    sendEmailPromise,
    send(
      ChangeCanDeployDraft.serialize({
        userId: user.id,
        permission: hasPermissionToDeploy,
        companyId: user.companyId,
        correlationId: req.traceId,
      }),
    ),
  ]);

  if (isFirstUser) {
    sendEvent(EVENTS.company_confirmation, {
      userId: user.id,
    });
  }

  res.status(204).send();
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
