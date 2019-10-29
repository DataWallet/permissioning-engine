import {isLive} from '@datawallet/constants/environment';
import {S3} from 'aws-sdk';
import aws from './config';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

const s3 = new S3({
  region: 'eu-central-1',
  sslEnabled: true,
  computeChecksums: true,
  ...(awsCredentials || {}),
});

const CONFIG_KEY = 'config.json';

const buildKey = (dateString, blockHeight, companyId) => {
  const date = new Date(dateString);
  return `company=${companyId}/year=${date.getFullYear()}/month=${date.getMonth() +
    1}/day=${date.getDate()}/${blockHeight}.json`;
};

const buildBody = transactions => {
  return transactions
    .map(transaction => JSON.stringify(transaction))
    .join('\r\n');
};

export const storeInS3 = async (
  timestamp,
  blockHeight,
  transactions,
  companyId,
) => {
  const key = buildKey(timestamp, blockHeight, companyId);
  const body = buildBody(transactions);

  const params = {
    Bucket: aws.bucketName,
    Body: body,
    Key: key,
  };

  await s3.putObject(params).promise();
};

export const storeConfigInS3 = async config => {
  const params = {
    Bucket: aws.bucketName,
    Body: JSON.stringify(config),
    Key: CONFIG_KEY,
  };

  await s3.putObject(params).promise();
};

export const getConfigFromS3 = async () => {
  const params = {
    Bucket: aws.bucketName,
    Key: CONFIG_KEY,
  };
  try {
    const data = await s3.getObject(params).promise();
    return JSON.parse(data.Body.toString('utf-8'));
  } catch (e) {
    if (e.code === 'NoSuchKey') {
      return {};
    }
    throw e;
  }
};
