import {getSubFolders, getFiles, storeInS3} from './s3';
import {getLatestBlockHeight, getBlock} from './cosmos';
import {server} from './config';

const getFirstIntValue = folder => {
  return parseInt(folder.split('.')[0], 10);
};

const getSecondIntValue = folder => {
  return parseInt(folder.split('=')[1], 10);
};

const getNextBlockInS3 = async () => {
  const yearFolders = await getSubFolders(`company=${server.companyId}`);
  if (yearFolders.length === 0) {
    return 1;
  }
  const years = yearFolders.map(getSecondIntValue);
  const maxYear = Math.max.apply(null, years);
  const monthFolders = await getSubFolders(
    `company=${server.companyId}/year=${maxYear}`,
  );
  if (monthFolders.length === 0) {
    return 1;
  }
  const months = monthFolders.map(getSecondIntValue);
  const maxMonth = Math.max.apply(null, months);
  const dayFolders = await getSubFolders(
    `company=${server.companyId}/year=${maxYear}/month=${maxMonth}`,
  );
  if (dayFolders.length === 0) {
    return 1;
  }
  const days = dayFolders.map(getSecondIntValue);
  const maxDay = Math.max.apply(null, days);
  const blockFiles = await getFiles(
    `company=${server.companyId}/year=${maxYear}/month=${maxMonth}/day=${maxDay}`,
  );
  if (blockFiles.length === 0) {
    return 1;
  }
  const blocks = blockFiles.map(getFirstIntValue);
  return Math.max.apply(null, blocks) + 1;
};

// eslint-disable-next-line import/prefer-default-export
export const continueMigration = async () => {
  const startingHeight = await getNextBlockInS3();
  const latest = await getLatestBlockHeight();

  for (let height = startingHeight; height <= latest; height += 1) {
    // @ts-ignore
    const {timestamp, transactions} = getBlock(height);
    storeInS3(timestamp, height, transactions);
  }
};
