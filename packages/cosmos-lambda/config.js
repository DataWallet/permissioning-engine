import {DOMAIN} from '@datawallet/constants/urls';

const aws = {
  accessKeyId: process.env.ACCESS_KEY_ID,
  secretAccessKey: process.env.SECRET_ACCESS_KEY,
  bucketName: process.env.BUCKET_NAME || `cluster-transactions.${DOMAIN}.com`,
};

export default aws;
