import {storeInS3, getConfigFromS3, storeConfigInS3} from './s3';
import {getLatestBlockHeight, getBlock} from './cosmos';
import {getClusters, updateClusters} from './clusters';

const INITIAL_BLOCK = 1;

const updateLastBlockInConfig = async (companyId, lastBlock) => {
  const config = await getConfigFromS3();
  for (let i = 0; i < config.companies.length; i += 1) {
    if (config.companies[i].companyId === companyId) {
      config.companies[i].lastBlock = lastBlock;
      break;
    }
  }
  await storeConfigInS3(config);
};

const migrateCompany = async (companyId, cosmosRestUrl, lastBlock) => {
  const startingHeight = lastBlock + 1;
  const latest = await getLatestBlockHeight(cosmosRestUrl);

  console.log(
    `Migrating company ${companyId} - next block to parse: ${startingHeight}, current height: ${latest}`,
  );

  /* eslint-disable no-await-in-loop */
  for (let height = startingHeight; height <= latest; height += 1) {
    const {timestamp, transactions} = await getBlock(height, cosmosRestUrl);
    if (transactions.length > 0) {
      await storeInS3(timestamp, height, transactions, companyId);
    }
    await updateLastBlockInConfig(companyId, height);
  }
};

export const migrateForAllCompanies = async () => {
  await updateClusters();
  const {companies} = await getClusters();

  /* eslint-disable no-await-in-loop */
  for (let i = 0; i < companies.length; i += 1) {
    const {companyId, cosmosRestUrl, lastBlock = INITIAL_BLOCK} = companies[i];
    await migrateCompany(companyId, cosmosRestUrl, lastBlock);
  }
};

export default migrateForAllCompanies;
