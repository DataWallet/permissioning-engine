import {NewCompany} from '@datawallet/bus-stop/lib/messages/company';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {receiver} from '@datawallet/bus-stop';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {getConfig, updateConfig} from './s3';

async function handleNewCompany(message, {accept, reject}, {log}) {
  const report = NewCompany.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid NewCompany message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  accept();

  const {companyId, cosmosRestUrl} = NewCompany.parse(message);

  try {
    const config = await getConfig();
    config[companyId] = cosmosRestUrl;
    await updateConfig(config);
  } catch (e) {
    log.error(e);
  }
}

let closeReceiver = null;

export default async function updateClusters() {
  if (closeReceiver) {
    return Promise.resolve();
  }

  const handlers = {
    [TOPICS.NEW_COMPANY]: handleNewCompany,
  };
  const serviceName = 'cosmos-lambda';
  closeReceiver = await receiver({serviceName, handlers});
  return new Promise(resolve => {
    setTimeout(async () => {
      resolve();
    }, 3000);
  });
}
