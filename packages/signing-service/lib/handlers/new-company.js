import {createCluster} from '../models/cluster';

export default async function newCompany({body}) {
  const {id: companyId, cosmosRestUrl} = body;
  await createCluster({
    companyId,
    cosmosRestUrl,
  });
}
