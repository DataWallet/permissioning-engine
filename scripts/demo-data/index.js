import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {createMessagesFromDraft} from '../../packages/signing-service/lib/handlers/new-published-draft';
import * as msgs from '../../packages/signing-service/lib/services/cosmos/messages';
import {sendSignedMessageFactory} from '../../packages/signing-service/lib/services/cosmos/send-signed-message';

const {readFile} = promises;

const file = 'draft.json';

async function run(msg, cb) {
  process.stdout.write('\n' + msg);
  const now = Date.now();
  if (typeof cb === 'function') await cb();
  else await cb;
  process.stdout.write(`${chalk.green('OK')} ${Date.now() - now}ms`);
}

const companyId = '00000000-0000-0000-0000-000000000000';
const cosmosRestUrl = 'http://localhost:1317';
const send = sendSignedMessageFactory({cosmosRestUrl, companyId});

/**
 * 1. add use cases
 * 2. add data point groups
 * 3. add data sources
 * 4. assign data point groups to use cases
 * 5. assign data sources to data point groups
 * 6. add categories
 */
async function main() {
  console.log(`\n${chalk.whiteBright('Creating demo data in Cosmos...')}`);

  const draft = await readFile(join(__dirname, file))
    .then(b => b.toString())
    .then(s => JSON.parse(s));

  const dLog = `publishing draft`;
  await run(dLog, async () => {
    const messages = createMessagesFromDraft(
      {dataSources: [], dataPointGroups: [], useCases: []},
      draft,
    );
    return send(messages);
  });
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
