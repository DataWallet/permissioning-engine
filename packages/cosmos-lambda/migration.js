import {storeInS3, getLastBlockFromS3, storeLastBlockInS3} from './s3';
import {getLatestBlockHeight, getBlock} from './cosmos';
import {getClusters, updateClusters} from './clusters';
import buildBody from './transactions';

const CONCURRENCY = 10;

const migrateCompany = async (companyId, cosmosRestUrl) => {
  const lastBlock = await getLastBlockFromS3(companyId);
  const startInBlock = lastBlock + 1;
  const latest = await getLatestBlockHeight(cosmosRestUrl);

  console.log(
    `Migrating company ${companyId} - next block to parse: ${startInBlock}, current height: ${latest}`,
  );

  /* eslint-disable no-await-in-loop */
  for (let height = startInBlock; height <= latest; height += CONCURRENCY) {
    const blocksToFetch = [];
    for (let i = height; i < height + CONCURRENCY; i += 1) {
      blocksToFetch.push(i);
    }
    const blocks = await Promise.all(
      blocksToFetch.map(block => getBlock(block, cosmosRestUrl)),
    );
    const blocksWithTxs = blocks.filter(block => block.transactions.length > 0);
    const blocksWithBody = blocksWithTxs.map(block => {
      const {transactions} = block;
      const body = buildBody(transactions);
      return {...block, body};
    });
    const blocksWithMessages = blocksWithBody.filter(
      block => block.body !== '',
    );

    await Promise.all(
      blocksWithMessages.map(block => {
        const {timestamp, blockHeight, body} = block;
        return storeInS3(timestamp, blockHeight, body, companyId);
      }),
    );
    await storeLastBlockInS3(companyId, height + CONCURRENCY - 1);
  }
};

export const migrateForAllCompanies = async () => {
  await updateClusters();
  const companies = await getClusters();
  const companyIds = Object.keys(companies);
  for (let i = 0; i < companyIds.length; i += 1) {
    const companyId = companyIds[i];
    const cosmosRestUrl = companies[companyId];
    await migrateCompany(companyId, cosmosRestUrl);
  }
};

export default migrateForAllCompanies;
