import {getOne as getCluster} from '../../models/cluster';
import {sendSignedMessageFactory} from './send-signed-message';
import cosmosFetchFactory from './cosmos-fetch';

export default async function clusterMiddleware(
  {body: {companyId}},
  _unused,
  prevMiddlewares = {},
) {
  const cluster = await getCluster(companyId);
  const sendSignedMessage = sendSignedMessageFactory(cluster.cosmosRestUrl);
  const cosmosFetch = cosmosFetchFactory(cluster.cosmosRestUrl);

  return {
    ...prevMiddlewares,
    sendSignedMessage,
    cosmosFetch,
  };
}
