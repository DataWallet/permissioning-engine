import {getSubFolders, getMaxBlockFromFiles, storeInS3} from './s3';
import {getLatestBlockHeight, getBlock} from './cosmos';
import {getClusters, updateClusters} from './clusters';

const INITIAL_BLOCK = 1;

const getNumberFromFolderName = folder => {
  return parseInt(folder.split('=')[1], 10);
};

const getNextBlockInS3 = async companyId => {
  const yearFolders = await getSubFolders(`company=${companyId}`);
  if (yearFolders.length === 0) {
    return INITIAL_BLOCK;
  }
  const years = yearFolders.map(getNumberFromFolderName);
  const maxYear = Math.max(...years);
  const monthFolders = await getSubFolders(
    `company=${companyId}/year=${maxYear}`,
  );
  if (monthFolders.length === 0) {
    return INITIAL_BLOCK;
  }
  const months = monthFolders.map(getNumberFromFolderName);
  const maxMonth = Math.max(...months);
  const dayFolders = await getSubFolders(
    `company=${companyId}/year=${maxYear}/month=${maxMonth}`,
  );
  if (dayFolders.length === 0) {
    return INITIAL_BLOCK;
  }
  const days = dayFolders.map(getNumberFromFolderName);
  const maxDay = Math.max(...days);
  const maxBlock = await getMaxBlockFromFiles(
    `company=${companyId}/year=${maxYear}/month=${maxMonth}/day=${maxDay}`,
    INITIAL_BLOCK,
  );
  return maxBlock + 1;
};

const migrateCompany = async (companyId, cosmosRestUrl) => {
  const startingHeight = await getNextBlockInS3(companyId);
  const latest = await getLatestBlockHeight(cosmosRestUrl);

  console.log(
    `Migrating company ${companyId} - next block to parse: ${startingHeight}, current height: ${latest}`,
  );

  /* eslint-disable no-await-in-loop */
  for (let height = startingHeight; height <= latest; height += 1) {
    const {timestamp, transactions} = await getBlock(height, cosmosRestUrl);
    await storeInS3(timestamp, height, transactions, companyId);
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
