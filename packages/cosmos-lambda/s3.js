import {S3} from 'aws-sdk';
import {isLive} from '@datawallet/constants/environment';
import {aws, server} from './config';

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

const buildKey = (dateString, blockHeight) => {
  const date = new Date(dateString);
  return `company=${
    server.companyId
  }/year=${date.getFullYear()}/month=${date.getMonth() +
    1}/day=${date.getDate()}/${blockHeight}.json`;
};

const buildBody = transactions => {
  return transactions
    .map(transaction => JSON.stringify(transaction))
    .join('\r\n');
};

export const storeInS3 = async (timestamp, blockHeight, transactions) => {
  const key = buildKey(timestamp, blockHeight);
  const body = buildBody(transactions);

  const params = {
    Bucket: aws.bucketName,
    Body: body,
    Key: key,
  };

  await s3.putObject(params).promise();
};

const getLastFolderInPath = folder => {
  return folder.match(/([^]*)\/*$/)[1];
};

export const getFiles = async folder => {
  const params = {
    Bucket: aws.bucketName,
    Delimiter: '/',
    Prefix: `${folder}/`,
  };

  const data = await s3.listObjectsV2(params).promise();
  const files = data.Contents.map(({Key}) => getLastFolderInPath(Key));
  return files;
};

export const getSubFolders = async folder => {
  const params = {
    Bucket: aws.bucketName,
    Delimiter: '/',
    Prefix: `${folder}/`,
  };

  const data = await s3.listObjectsV2(params).promise();
  const folders = data.CommonPrefixes.map(({Prefix}) =>
    getLastFolderInPath(Prefix),
  );

  return folders;
};
