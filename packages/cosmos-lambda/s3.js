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

const leadingZeroPad = date => {
  return `0${date}`.slice(-2);
};

const buildKey = (dateString, blockHeight, companyId) => {
  const date = new Date(dateString);
  return `company=${companyId}/year=${date.getFullYear()}/month=${leadingZeroPad(
    date.getMonth() + 1,
  )}/day=${leadingZeroPad(
    date.getDate(),
  )}/${blockHeight}-${date.toISOString()}.json`;
};

const write = ({Bucket, Body, Key}) =>
  s3
    .putObject({Bucket, Body: Buffer.from(JSON.stringify(Body)), Key})
    .promise();

export const writeBlock = (timestamp, blockHeight, body, companyId) => {
  const key = buildKey(timestamp, blockHeight, companyId);

  return write({Bucket: aws.bucketName, Body: body, Key: key});
};

export const updateConfig = config =>
  write({Bucket: aws.bucketName, Body: config, Key: CONFIG_KEY});

export const getConfig = async () => {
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

export const updateLastParsedBlock = (companyId, lastBlock) =>
  write({
    Bucket: aws.bucketName,
    Body: lastBlock,
    Key: `${LAST_PARSED_FILE_NAME}/${companyId}`,
  });

export const getLastParsedBlock = async companyId => {
  const params = {
    Bucket: aws.bucketName,
    Key: `${LAST_PARSED_FILE_NAME}/${companyId}`,
  };
  try {
    const data = await s3.getObject(params).promise();
    return parseInt(JSON.parse(data.Body.toString()), 10);
  } catch (e) {
    if (e.code === 'NoSuchKey') {
      return PRE_INITIAL_BLOCK;
    }
    throw e;
  }
};
