import passport from 'passport';
import {Router} from 'express';
import {findById} from '../models/company';
import {findUser} from '../models/user';
import {getAllByCompany} from '../models/third-party-credentials';

const router = Router();
router.get(
  '/:companyId',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const [company, user] = await Promise.all([
      findById(req.params.companyId),
      findUser({id: req.user}),
    ]);
    if (company.id !== user.companyId) {
      res.status(403).send();
      return;
    }
    const savedCredentials = await getAllByCompany(company.id);
    res.json({
      ...company,
      activeThirdPartyAccounts: savedCredentials
        .filter(x => !x.expiredAt)
        .map(x => x.serviceName),
    });
  },
);

export default router;
