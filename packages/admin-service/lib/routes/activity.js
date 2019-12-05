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
import {getWithFilters} from '../models/pending-requests';
import {findById as getCompanyById} from '../models/company';
import {getByUserIdAndType, EMAIL_TYPES} from '../models/user-emails-sent';
import sendEmail from '../services/email';

const router = Router();

router.use(jwtAuthenticate).get('/', async (req, res) => {
  const {
    user: {companyId},
  } = req;
  const {limit, page, userId} = req.query;
  const allActivity = await getWithFilters({companyId, limit, page, userId});
  res.json(allActivity);
});

export default router;
