const AWS = require('aws-sdk');
const config = require('./config');

AWS.config.update({
  accessKeyId: config.accessKeyId,
  secretAccessKey: config.secretAccessKey,
});

const s3 = new AWS.S3();

const buildKey = (dateString, blockHeight) => {
  const date = new Date(dateString);
  return `company=${
    config.companyId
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
    Bucket: config.bucketName,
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
    Bucket: config.bucketName,
    Delimiter: '/',
    Prefix: `${folder}/`,
  };

  const data = await s3.listObjectsV2(params).promise();
  const files = data.Contents.map(({Key}) => getLastFolderInPath(Key));
  return files;
};

export const getSubFolders = async folder => {
  const params = {
    Bucket: config.bucketName,
    Delimiter: '/',
    Prefix: `${folder}/`,
  };

  const data = await s3.listObjectsV2(params).promise();
  const folders = data.CommonPrefixes.map(({Prefix}) =>
    getLastFolderInPath(Prefix),
  );

  return folders;
};
