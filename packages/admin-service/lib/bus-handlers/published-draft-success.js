import {aws} from '../config';
import uploadJSON from '@datawallet/common/node/aws/upload-json';
import {isLive} from '@datawallet/constants/environment';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {findById} from '../models/company';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

export default async function cosmosPublishDraftSuccessHandler({companyId}) {
  const company = await findById(companyId);
  await uploadJSON({
    awsCredentials,
    Bucket: BRAND_S3_BUCKET,
    Key: WELL_KNOWN_COMPANY_URLS.personalization(companyId),
    json: company.personalization,
  });
}
