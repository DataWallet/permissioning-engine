import {Router} from 'express';
import {isLive} from '@datawallet/constants/environment';
import {getSignedPost} from '@datawallet/common/node/aws';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import uploadJSON from '@datawallet/common/node/aws/upload-json';
import {findByUserId, updatePersonalization} from '../models/company';
import {getAllByCompany} from '../models/third-party-credentials';
import {aws} from '../config';
import jwtAuthenticate from '../utils/jwt-authenticate';
import {getAllByCompanyId as getUsers} from '../models/user';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

const router = Router();
router
  .use(jwtAuthenticate)

  .get('/', async (req, res) => {
    const company = await findByUserId(req.user.id);
    const savedCredentials = await getAllByCompany(company.id);

    res.json({
      ...company,
      activeThirdPartyAccounts: [
        'webhooks',
        ...savedCredentials.filter(x => !x.expiredAt).map(x => x.serviceName),
      ],
    });
  })
  .get('/users', async (req, res) => {
    const teamMembers = await getUsers(req.user.companyId);
    res.json(teamMembers);
  })
  .put('/personalization', async (req, res) => {
    // todo: some sanity checks on req.body
    const company = await updatePersonalization(req.user.companyId, req.body);
    // todo: only do this on draft publication
    await uploadJSON({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      Key: WELL_KNOWN_COMPANY_URLS.personalization(req.user.companyId),
      json: company.personalization,
    });
    await res.status(200).json(company);
  })
  .post('/upload-asset', async (req, res) => {
    const SIGNED_URL_EXPIRY = 600; // 10 minutes
    const {assetType, ContentLength, ContentType} = req.body;

    const signedPost = await getSignedPost({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      ContentLength,
      ContentType,
      Expires: SIGNED_URL_EXPIRY,
      Key: WELL_KNOWN_COMPANY_URLS.image(
        req.user.companyId,
        `${assetType}-${new Date().getTime()}`,
      ),
      acl: 'public-read',
    });

    // TODO: save Key in db for 10 SIGNED_URL_EXPIRY seconds
    res.json({signedPost});
  });

export default router;
