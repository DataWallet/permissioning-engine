import {Router} from 'express';
import {isLive} from '@datawallet/constants/environment';
import {getSignedPost} from '@datawallet/common/node/aws';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {
  findByUserId,
  updatePersonalization,
  updateSettings,
} from '../models/company';
import {getAllByCompany} from '../models/third-party-credentials';
import {aws, stripe, planIds} from '../config';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import {getAllByCompanyId as getUsers} from '../models/user';
import {handleChecklistItems} from './checklist';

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
        ...savedCredentials.map(x => x.serviceName),
      ],
      expiredThirdPartyAccounts: [
        ...savedCredentials.filter(x => x.expiredAt).map(x => x.serviceName),
      ],
    });
  })
  .get('/users', async (req, res) => {
    const teamMembers = await getUsers(req.user.companyId);
    res.json(teamMembers);
  })
  .put('/personalization', async (req, res) => {
    // todo: some sanity checks on req.body
    const company = await findByUserId(req.user.id);
    const newCompany = await updatePersonalization(
      req.user.companyId,
      req.body,
    );

    await handleChecklistItems(req.user.companyId, company, newCompany, {
      correlationId: req.traceId,
    });

    res.status(200).json(newCompany);
  })
  .put('/settings', async (req, res) => {
    const company = await findByUserId(req.user.id);
    const newCompany = await updateSettings(req.user.companyId, req.body);

    await handleChecklistItems(req.user.companyId, company, newCompany, {
      correlationId: req.traceId,
    });

    res.status(200).json(newCompany);
  })
  .post('/upload-asset', async (req, res) => {
    const SIGNED_URL_EXPIRY = 600; // 10 minutes
    const {assetType, ContentLength, ContentType, sha512} = req.body;

    const signedPost = await getSignedPost({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      ContentLength,
      ContentType,
      Expires: SIGNED_URL_EXPIRY,
      Key: WELL_KNOWN_COMPANY_URLS.image(
        req.user.companyId,
        `${assetType}-${sha512 || new Date().getTime()}`,
      ),
      acl: 'public-read',
    });

    // TODO: save Key in db for 10 SIGNED_URL_EXPIRY seconds
    res.json({signedPost});
  })
  .post('/checkout-session', async (req, res) => {
    const company = await findByUserId(req.user.id);
    const session = await stripe.checkout.sessions.create({
      customer: company.stripeCustomerId,
      payment_method_types: ['card'],
      subscription_data: {
        items: [
          {
            plan: planIds.tierOne,
          },
        ],
      },
      success_url: 'https://example.com/success',
      cancel_url: 'https://example.com/cancel',
    });
    res.json(session.id);
  });

export default router;
