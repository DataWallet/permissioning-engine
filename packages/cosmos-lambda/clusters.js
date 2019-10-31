import {receiver} from '../bus-stop';
import TOPICS from '../bus-stop/lib/topics';
import {getConfig, updateConfig} from './s3';

async function handleNewCompany({body}) {
  const {companyId, cosmosRestUrl} = body;
  const config = await getConfig();
  config[companyId] = cosmosRestUrl;
  await updateConfig(config);
}

export default async function updateClusters() {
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
}
