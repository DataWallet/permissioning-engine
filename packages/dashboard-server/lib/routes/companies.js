import passport from 'passport';
import {Router} from 'express';
import {v4} from 'uuid';
import {findById, updatePersonalization} from '../models/company';
import {findUser} from '../models/user';
import {getSignedPost} from '../services/aws';
import {getAllByCompany} from '../models/third-party-credentials';

function companySafeGuard(extractCompanyId) {
  return async (req, res, next) => {
    const [company, user] = await Promise.all([
      findById(extractCompanyId(req)),
      findUser({id: req.user}),
    ]);

    if (company.id !== user.companyId) {
      res.status(403).send();
      return;
    }
    next();
  };
}

const router = Router();
router.get(
  '/:companyId',
  passport.authenticate('jwt', {session: false}),
  companySafeGuard(req => req.params.companyId),
  async (req, res) => {
    const company = await findById(req.params.companyId);
    const savedCredentials = await getAllByCompany(company.id);

    res.json({
      ...company,
      activeThirdPartyAccounts: [
        'webhooks',
        ...savedCredentials.filter(x => !x.expiredAt).map(x => x.serviceName),
      ],
    });
  },
);

router.put(
  '/:companyId/personalization',
  passport.authenticate('jwt', {session: false}),
  companySafeGuard(req => req.params.companyId),
  async (req, res) => {
    // todo: some sanity checks on req.body
    const company = await updatePersonalization(req.params.companyId, req.body);
    res.status(204).json(company);
  },
);

router.post(
  '/:companyId/upload-asset',
  passport.authenticate('jwt', {session: false}),
  companySafeGuard(req => req.params.companyId),
  async (req, res) => {
    const SIGNED_URL_EXPIRY = 600; // 10 minutes
    const Bucket = 'test.pnyks.com'; // TODO: ask @alex for a bucket
    const {/* assetType, */ ContentLength, ContentType} = req.body;

    const signedPost = await getSignedPost({
      Bucket,
      ContentLength,
      ContentType,
      Expires: SIGNED_URL_EXPIRY,
      Key: v4(),
      acl: 'public-read',
    });

    // TODO: save Key in db for 10 SIGNED_URL_EXPIRY seconds
    res.json({signedPost});
  },
);

export default router;
