import {NOT_FOUND} from '@datawallet/bus-stop/lib/errors';
import {getOne as getCluster} from '../../models/cluster';
import {sendSignedMessageFactory} from './send-signed-message';
import cosmosFetchFactory from './cosmos-fetch';

export default async function clusterMiddleware(
  {body: {companyId}},
  {reject},
  prevMiddlewares = {},
) {
  const cluster = await getCluster(companyId);
  if (!cluster) {
    const errorMessage = `No cluster for company id ${companyId}`;
    reject({
      condition: NOT_FOUND,
      description: errorMessage,
    });
    throw new Error(errorMessage);
  }

  const options = {
    cosmosRestUrl: cluster.cosmosRestUrl,
    companyId,
  };
  const sendSignedMessage = sendSignedMessageFactory(options);
  const cosmosFetch = cosmosFetchFactory(options);

  return {
    ...prevMiddlewares,
    sendSignedMessage,
    cosmosFetch,
  };
}
