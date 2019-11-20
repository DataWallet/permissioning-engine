import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {
  sendSignedMessageFactory,
  adminData,
} from '../../packages/signing-service/lib/services/cosmos/send-signed-message';
import {
  createMessagesFromDraft,
  addSenderToMessages,
} from '../../packages/signing-service/lib/handlers/new-published-draft';

const {readFile} = promises;

const file = 'draft.json';

async function run(msg, cb) {
  process.stdout.write('\n' + msg);
  const now = Date.now();
  if (typeof cb === 'function') await cb();
  else await cb;
  process.stdout.write(`${chalk.green('OK')} ${Date.now() - now}ms`);
}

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

  const sendSignedMessage = sendSignedMessageFactory('http://localhost:1317');
  const dLog = `publishing draft`;
  await run(dLog, async () => {
    const messages = createMessagesFromDraft(
      {dataSources: [], dataPointGroups: [], useCases: []},
      draft,
    );
    await sendSignedMessage(
      addSenderToMessages(messages, adminData.cosmosAddress),
    );
  });
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
