import {storeInS3, getLastBlockFromS3, storeLastBlockInS3} from './s3';
import {getLatestBlockHeight, getBlock} from './cosmos';
import {getClusters, updateClusters} from './clusters';
import buildBody from './transactions';

// TODO: Use Promise.all to do some blocks in parallel
const exportBlock = async (height, companyId, cosmosRestUrl) => {
  const {timestamp, transactions} = await getBlock(height, cosmosRestUrl);
  if (transactions.length > 0) {
    const body = buildBody(transactions);
    if (body !== '') {
      await storeInS3(timestamp, height, body, companyId);
    }
  }
  await storeLastBlockInS3(companyId, height);
};

const migrateCompany = async (companyId, cosmosRestUrl) => {
  const lastBlock = await getLastBlockFromS3(companyId);
  const startingHeight = lastBlock + 1;
  const latest = await getLatestBlockHeight(cosmosRestUrl);

  console.log(
    `Migrating company ${companyId} - next block to parse: ${startingHeight}, current height: ${latest}`,
  );

  /* eslint-disable no-await-in-loop */
  for (let height = startingHeight; height <= latest; height += 1) {
    await exportBlock(height, companyId, cosmosRestUrl);
  }
};

export const migrateForAllCompanies = async () => {
  await updateClusters();
  const {companies} = await getClusters();

  /* eslint-disable no-await-in-loop */
  for (let i = 0; i < companies.length; i += 1) {
    const {companyId, cosmosRestUrl} = companies[i];
    await migrateCompany(companyId, cosmosRestUrl);
  }
};

export default migrateForAllCompanies;
