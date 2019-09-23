import passport from 'passport';
import {Router} from 'express';
import {isLive} from '@datawallet/constants/environment';
import {getSignedPost} from '@datawallet/common/node/aws';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import uploadJSON from '@datawallet/common/node/aws/upload-json';
import {findById, updatePersonalization} from '../models/company';
import {findUser} from '../models/user';
import {getAllByCompany} from '../models/third-party-credentials';
import {aws} from '../config';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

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
    // todo: only do this on draft publication
    await uploadJSON({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      Key: WELL_KNOWN_COMPANY_URLS.personalization(req.params.companyId),
      json: company.personalization,
    });
    await res.status(200).json(company);
  },
);

router.post(
  '/:companyId/upload-asset',
  passport.authenticate('jwt', {session: false}),
  companySafeGuard(req => req.params.companyId),
  async (req, res) => {
    const SIGNED_URL_EXPIRY = 600; // 10 minutes
    const {assetType, ContentLength, ContentType} = req.body;

    const signedPost = await getSignedPost({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      ContentLength,
      ContentType,
      Expires: SIGNED_URL_EXPIRY,
      Key: WELL_KNOWN_COMPANY_URLS.image(
        req.params.companyId,
        `${assetType}-${new Date().getTime()}`,
      ),
      acl: 'public-read',
    });

    // TODO: save Key in db for 10 SIGNED_URL_EXPIRY seconds
    res.json({signedPost});
  },
);

export default router;
