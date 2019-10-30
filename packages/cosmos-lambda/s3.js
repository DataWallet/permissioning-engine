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
const LAST_PARSED_FILE_NAME = 'last_parsed_block';
const PRE_INITIAL_BLOCK = 0;

const buildKey = (dateString, blockHeight, companyId) => {
  const date = new Date(dateString);
  return `company=${companyId}/year=${date.getFullYear()}/month=${date.getMonth() +
    1}/day=${date.getDate()}/${blockHeight}.json`;
};

export const storeInS3 = async (timestamp, blockHeight, body, companyId) => {
  const key = buildKey(timestamp, blockHeight, companyId);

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

export const storeLastBlockInS3 = async (companyId, lastBlock) => {
  const params = {
    Bucket: aws.bucketName,
    Body: Buffer.from(lastBlock.toString()),
    Key: `${LAST_PARSED_FILE_NAME}/${companyId}`,
  };

  await s3.putObject(params).promise();
};

export const getLastBlockFromS3 = async companyId => {
  const params = {
    Bucket: aws.bucketName,
    Key: `${LAST_PARSED_FILE_NAME}/${companyId}`,
  };
  try {
    const data = await s3.getObject(params).promise();
    return parseInt(data.Body.toString('utf-8'), 10);
  } catch (e) {
    if (e.code === 'NoSuchKey') {
      return PRE_INITIAL_BLOCK;
    }
    throw e;
  }
};
