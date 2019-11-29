import {Router} from 'express';
import uniq from 'lodash/uniq';
import differenceInHours from 'date-fns/differenceInHours';
import {
  PERMISSIONS,
  ROLES,
  PERMISSION_DRAFT_DEPLOY,
} from '@datawallet/common/utils/admin-dashboard-roles';
import {DASHBOARD_FRONT_END_URL} from '@datawallet/constants/urls';
import {ChangeCanDeployDraft} from '@datawallet/bus-stop/lib/messages/roles';
import {send} from '@datawallet/bus-stop';
import {isLive} from '@datawallet/constants/environment';
import {
  findSafeUser,
  createUnverifiedUser,
  findUser,
  deleteUser,
  updateUser,
  verifyPassword,
} from '../models/user';
import jwtAuthenticate from '../utils/jwt-authenticate';
import hasPermission from '../utils/has-permission';
import {setPermissions} from '../models/permissions';
import {findById as getCompanyById} from '../models/company';
import {getByUserIdAndType, EMAIL_TYPES} from '../models/user-emails-sent';
import sendEmail from '../services/email';

const router = Router();
router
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
      user = await createUnverifiedUser({
        companyId: req.user.companyId,
        permissions,
        email,
      });
    }

    const alreadySent = await getByUserIdAndType(user.id, EMAIL_TYPES.INVITE);
    if (alreadySent) {
      const {sentAt} = alreadySent;
      if (differenceInHours(sentAt, new Date()) < 1) {
        // TODO: we silently ignore the repeat?
        return;
      }
    }

    const company = await getCompanyById(req.user.companyId);
    await sendEmail({
      to: email,
      from: `no-reply@datawallet.com`,
      template: 'invite-member',
      variables: {
        company,
        user,
        registrationLink: `${DASHBOARD_FRONT_END_URL}/join/${user.confirmToken}`,
      },
      type: EMAIL_TYPES.INVITE,
      userId: user.id,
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
