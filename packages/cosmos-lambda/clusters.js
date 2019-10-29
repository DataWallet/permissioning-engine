import {receiver} from '../bus-stop';
import TOPICS from '../bus-stop/lib/topics';
import {getConfigFromS3, storeConfigInS3} from './s3';

const PRE_INITIAL_BLOCK = 0;

async function handleNewCompany({body}) {
  const {companyId, cosmosRestUrl} = body;
  const config = await getConfigFromS3();
  if (!('companies' in config)) {
    config.companies = [];
  }
  config.companies.push({
    companyId,
    cosmosRestUrl,
    lastBlock: PRE_INITIAL_BLOCK,
  });
  await storeConfigInS3(config);
}

export const updateClusters = async () => {
  const handlers = {
    [TOPICS.NEW_COMPANY]: (message, {accept, reject}) =>
      handleNewCompany(message)
        .then(() => accept())
        .catch(e => reject(e)),
  };
  const serviceName = 'cosmos-lambda';
  const closeReceiver = await receiver({serviceName, handlers});
  return new Promise(resolve => {
    setTimeout(async () => {
      await closeReceiver();
      resolve();
    }, 3000);
  });
};

export const getClusters = async () => {
  return getConfigFromS3();
};
