import {
  writeBlock,
  getConfig,
  updateLastParsedBlock,
  getLastParsedBlock,
} from './s3';
import {getLatestBlockHeight, getBlock} from './cosmos';
import updateClusters from './clusters';

const CONCURRENCY = 10;

const validMessages = [
  'identity/SetUserIdentity',
  'permissions/AddUseCase',
  'permissions/UpdateUseCase',
  'permissions/AddDataPointGroupRequestToUser',
  'permissions/OptInToUseCase',
  'permissions/OptOutFromUseCase',
];

const migrateCompany = async (companyId, cosmosRestUrl) => {
  const lastBlock = await getLastParsedBlock(companyId);
  const startInBlock = lastBlock + 1;
  const latest = await getLatestBlockHeight(cosmosRestUrl);

  // eslint-disable-next-line no-console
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

    const validBlocks = blocks
      .filter(block => block.transactions.length > 0)
      .map(({transactions, ...block}) => {
        if (transactions.length > 1) {
          // remove this after a few clean runs
          throw new Error(
            `transaction arrary is malformed ${JSON.stringify(transactions)}`,
          );
        }
        return {
          ...block,
          transactions: transactions[0].filter(message =>
            validMessages.includes(message.type),
          ),
        };
      })
      .filter(block => block.transactions.length > 0);

    await Promise.all(
      validBlocks.map(block =>
        writeBlock(
          block.timestamp,
          block.blockHeight,
          block.transactions,
          companyId,
        ),
      ),
    );
    await updateLastParsedBlock(companyId, height + CONCURRENCY - 1);
  }
};

export const migrateForAllCompanies = async () => {
  await updateClusters();
  const companies = await getConfig();

  const entries = Object.entries(companies);
  // eslint-disable-next-line no-restricted-syntax
  for (const [companyId, clusterUrl] of entries) {
    await migrateCompany(companyId, clusterUrl);
  }
};

export default migrateForAllCompanies;
