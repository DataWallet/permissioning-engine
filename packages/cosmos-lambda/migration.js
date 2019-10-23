import {getSubFolders, getFiles, storeInS3} from './s3';
import {getLatestBlockHeight, getBlock} from './cosmos';
import {getClusters, updateClusters} from './clusters';

const INITIAL_BLOCK = 1;

const getBlockNumberFromFileName = folder => {
  return parseInt(folder.split('.')[0], 10);
};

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
  const blockFiles = await getFiles(
    `company=${companyId}/year=${maxYear}/month=${maxMonth}/day=${maxDay}`,
  );
  if (blockFiles.length === 0) {
    return INITIAL_BLOCK;
  }
  const blocks = blockFiles.map(getBlockNumberFromFileName);
  return Math.max(...blocks) + 1;
};

const migrateCompany = async (companyId, cosmosRestUrl) => {
  const startingHeight = await getNextBlockInS3(companyId);
  const latest = await getLatestBlockHeight(cosmosRestUrl);

  console.log(
    'migrateCompany: ',
    companyId,
    cosmosRestUrl,
    startingHeight,
    latest,
  );

  /* eslint-disable no-await-in-loop */
  for (let height = startingHeight; height <= latest; height += 1) {
    const {timestamp, transactions} = await getBlock(height, cosmosRestUrl);
    await storeInS3(timestamp, height, transactions, companyId);
  }
};

export const migrateForAllCompanies = async () => {
  await updateClusters();
  const clusters = await getClusters();
  const {companies} = clusters;

  /* eslint-disable no-await-in-loop */
  for (let i = 0; i <= companies.length; i += 1) {
    const {companyId, cosmosRestUrl} = companies[i];
    await migrateCompany(companyId, cosmosRestUrl);
  }
};

export default migrateForAllCompanies;
