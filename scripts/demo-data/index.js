import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {v4} from 'uuid';
import {send} from '@datawallet/bus-stop';
import {NewPublishedDraft} from '@datawallet/bus-stop/lib/messages/draft';
import {sendSignedMessageFactory} from '../../packages/signing-service/lib/services/cosmos/send-signed-message';
import cosmosFetchFactory from '../../packages/signing-service/lib/services/cosmos/cosmos-fetch';
import handleNewPublishedDraft from '../../packages/signing-service/lib/handlers/new-published-draft';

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
const sendSignedMessage = sendSignedMessageFactory({cosmosRestUrl, companyId});
const cosmosFetch = cosmosFetchFactory({cosmosRestUrl, companyId});

// hacky way to generate new IDs everytime we want
// to deploy a new draft
function getNewDraft(draft) {
  const strDraft = JSON.stringify(draft);
  const regex = /(\{){0,1}[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}(\}){0,1}/g;
  const uuids = strDraft.match(regex);

  let newStrDraft = JSON.stringify(draft);
  uuids.forEach(uuid => {
    if (uuid === '00000000-0000-0000-0000-000000000000') {
      // leave default branding
      return;
    }

    newStrDraft = newStrDraft.replace(new RegExp(uuid, 'g'), v4());
  });

  return JSON.parse(newStrDraft);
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

  const dLog = `publishing draft`;
  await run(dLog, async () => {
    const newDraft = getNewDraft(draft);
    await handleNewPublishedDraft(
      NewPublishedDraft.serialize({
        ...newDraft,
        companyId,
        draftId: '0',
        userId: '',
      }),
      {accept: () => {}},
      {sendSignedMessage, cosmosFetch, log: console, send},
    );
  });
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
