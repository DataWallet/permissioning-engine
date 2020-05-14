import {Router} from 'express';
import uniq from 'lodash/uniq';
import bodyParser from 'body-parser';
import isEmail from 'validator/lib/isEmail';
import {
  PERMISSIONS,
  ROLES,
  ROLE_PERMISSIONS,
  PERMISSION_DRAFT_DEPLOY,
} from '@datawallet/common/utils/admin-dashboard-roles';
import {
  DASHBOARD_FRONT_END_URL,
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {ChangeCanDeployDraft} from '@datawallet/bus-stop/lib/messages/roles';
import {NewCompany} from '@datawallet/bus-stop/lib/messages/company';
import {send} from '@datawallet/bus-stop';
import {isLive} from '@datawallet/constants/environment';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import uploadJSON from '@datawallet/common/node/aws/upload-json';
import {withTransaction} from '@datawallet/common/node/postgres/query';
import {
  findSafeUser,
  createUnverifiedUser,
  findUser,
  deleteUser,
  updateUser,
  verifyPassword,
} from '../models/user';
import hasPermission from '../utils/has-permission';
import {setPermissions} from '../models/permissions';
import sendEmail from '../services/email';
import {createCompany} from '../models/company';
import {aws} from '../config';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

async function register({
  companyName,
  email,
  name,
  tier,
  intent,
  correlationId,
}) {
  if (!companyName) {
    // eslint-disable-next-line no-throw-literal
    throw {companyNameError: 'Invalid company name.'};
  }

  if (!email || !isEmail(email)) {
    // eslint-disable-next-line no-throw-literal
    throw {emailError: 'Invalid email address.'};
  }

  const existingUser = await findUser({email});
  if (existingUser) {
    // eslint-disable-next-line no-throw-literal
    throw {emailError: 'A user with this email already exists.'};
  }

  const {company, user} = await withTransaction(async sql => {
    const newCompany = await createCompany({name: companyName}, sql);
    const newUser = await createUnverifiedUser(
      {
        email,
        companyId: newCompany.id,
        permissions: ROLE_PERMISSIONS[ROLES.owner],
        name,
        tier,
        intent,
      },
      sql,
    );
    return {company: newCompany, user: newUser};
  });

  await Promise.all([
    send(
      NewCompany.serialize({
        id: company.id,
        correlationId,
      }),
    ),
    sendEmail({
      userId: user.id,
      type: 'REGISTER',
      subject: 'Your new Datawallet organization',
      data: {
        confirmUrl: `${DASHBOARD_FRONT_END_URL}/join/${user.confirmToken}`,
        companyName,
      },
    }),
    uploadJSON({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      Key: WELL_KNOWN_COMPANY_URLS.personalization(company.id),
      json: company.personalization,
      invalidate: true,
    }),
    uploadJSON({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      Key: WELL_KNOWN_COMPANY_URLS.publicData(company.id),
      json: company.settings,
      invalidate: true,
    }),
  ]);
}

const router = Router();
router
  .post('/register', async (req, res) => {
    const {companyName, email, name, tier, intent} = req.body;

    try {
      await register({
        companyName,
        email,
        name,
        tier,
        intent,
        correlationId: req.traceId,
      });
      res.status(204).send();
    } catch (jsonErr) {
      res.status(400).json({
        status: 400,
        ...jsonErr,
      });
    }
  })
  .post(
    '/register/unbounce',
    bodyParser.urlencoded({extended: true}),
    async (req, res) => {
      const UNBOUNCE_IPS = ['54.241.34.25', '50.19.99.184'];
      if (!req.ips || !req.ips.find(ip => UNBOUNCE_IPS.includes(ip))) {
        console.log('Should not accept this message?');
        console.log(JSON.stringify({UNBOUNCE_IPS}));
        console.log(JSON.stringify({ips: req.ips, ip: req.ip}));
        // res.status(400).send();
        // return;
      }

      try {
        const {companyName, email, name, tier} = JSON.parse(
          req.body['data.json'],
        );

        // for some reason unbouce wraps everything in arrays???
        await register({
          companyName: companyName[0],
          email: email[0],
          name: name[0],
          tier: tier[0],
          correlationId: req.traceId,
        });
        res.status(204).send();
      } catch (jsonErr) {
        res.status(400).json({
          status: 400,
          ...jsonErr,
        });
      }
    },
  )
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    res.json(await findSafeUser({id: req.user.id}));
  })
  .delete('/:id', hasPermission(['user:delete']), async (req, res) => {
    const {id} = req.params;
    const userToBeDeleted = await findUser({id});

    if (userToBeDeleted.role === ROLES.owner) {
      res.status(400).json({status: 400, error: "Can't delete an Owner."});
      return;
    }
    if (userToBeDeleted.role === ROLES.admin && req.user.role !== ROLES.owner) {
      res
        .status(400)
        .json({status: 400, error: 'Only Owners can delete admins.'});
      return;
    }
    if (userToBeDeleted.id === req.user.id) {
      res
        .status(400)
        .json({status: 400, error: "Can't delete yourself. Cheer up!"});
      return;
    }
    if (userToBeDeleted.companyId !== req.user.companyId) {
      res.status(400).json({
        status: 400,
        error: "Can't delete people from other companies. Mind your business!",
      });
      return;
    }

    await deleteUser(userToBeDeleted.id);
    await send(
      ChangeCanDeployDraft.serialize({
        userId: userToBeDeleted.id,
        permission: false,
        companyId: userToBeDeleted.companyId,
        correlationId: req.traceId,
      }),
    );
    res.status(204).send();
  })

  .post('/invite', hasPermission(['user:create']), async (req, res) => {
    const {email, permissions} = req.body;
    let user = await findUser({email});
    if (!user) {
      user = await withTransaction(sql =>
        createUnverifiedUser(
          {
            companyId: req.user.companyId,
            permissions,
            email,
          },
          sql,
        ),
      );
    } else if (user.companyId !== req.user.companyId) {
      res.status(401).json({
        status: 401,
        error: 'This user belongs to a different team.',
      });
      return;
    }

    await sendEmail({
      userId: user.id,
      type: 'INVITE',
      subject: 'Invitation to collaborate on Datawallet',
      data: {
        name: req.user.name,
        email: req.user.email,
        confirmUrl: `${DASHBOARD_FRONT_END_URL}/join/${user.confirmToken}`,
      },
    });

    res.status(204).send();
  })
  .put('/:id/permissions', hasPermission(['user:create']), async (req, res) => {
    const {id} = req.params;
    const newPermissions = uniq(req.body);
    if (
      !Array.isArray(newPermissions) ||
      !newPermissions.every(p => Object.keys(PERMISSIONS).includes(p))
    ) {
      res.status(400).json({
        status: 400,
        error: 'One or more permissions are invalid',
      });
    }

    const userToBeEdited = await findUser({id});
    if (userToBeEdited.role === ROLES.owner) {
      res.status(400).json({status: 400, error: "Can't edit an owner."});
      return;
    }
    if (userToBeEdited.role === ROLES.admin && req.user.role !== ROLES.owner) {
      res
        .status(400)
        .json({status: 400, error: 'Only Owners can edit admins.'});
      return;
    }
    if (userToBeEdited.id === req.user.id) {
      res.status(400).json({status: 400, error: "Can't edit yourself. Ew!"});
      return;
    }

    await setPermissions(userToBeEdited.id, newPermissions);
    const hasPermissionToDeploy = newPermissions.includes(
      PERMISSION_DRAFT_DEPLOY,
    );
    await send(
      ChangeCanDeployDraft.serialize({
        userId: userToBeEdited.id,
        permission: hasPermissionToDeploy,
        companyId: userToBeEdited.companyId,
        correlationId: req.traceId,
      }),
    );

    res.status(204).send();
  })
  .put('/', async (req, res) => {
    const {email, newPassword, name, currentPassword} = req.body;

    if (!email && !name && !newPassword) {
      res.status(401).json({
        code: 401,
        error: `New email, new name, or new password necessary`,
      });
      return;
    }

    if (
      !currentPassword ||
      !(await verifyPassword(req.user.password, currentPassword))
    ) {
      res.status(401).json({code: 401, error: `Wrong password`});
      return;
    }

    try {
      await updateUser(req.user.id, {email, password: newPassword, name});
    } catch (e) {
      if (e.message.includes('unique')) {
        res.status(403).json({
          code: 403,
          error: 'A user with the same email already exists',
        });
        return;
      }

      res
        .status(500)
        .json({code: 500, error: isLive ? 'Internal server error' : e});
      return;
    }
    res.status(200).send(await findSafeUser({id: req.user.id}));
  });

export default router;
