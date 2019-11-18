import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {v4} from 'uuid';
import {send} from '@datawallet/bus-stop';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {query} from '@datawallet/common/node/postgres/query';
import handleNewPublishedDraft from '../../packages/signing-service/lib/handlers/new-published-draft';
import {sendSignedMessageFactory} from '../../packages/signing-service/lib/services/cosmos/send-signed-message';
import cosmosFetchFactory from '../../packages/signing-service/lib/services/cosmos/cosmos-fetch';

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
    // replace uuids with new ones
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
    const newDraft = JSON.parse(newStrDraft);

    const {rows} = await query(
      `select user_id from admin_service.user_permissions perms,
			  admin_service.users users
			  where 'draft:deploy' = any(perms.permissions)
			    and users.company_id = 'a6715599-154d-4524-9595-63615ef1d34e'
			    and perms.user_id = users.id
			  limit 1`,
    );
    if (rows.length === 0) {
      console.error('No user with draft:deploy permissions for this company');
      return;
    }
    const {user_id: userId} = rows[0];

    await handleNewPublishedDraft(
      {
        topic: TOPICS.NEW_PUBLISHED_DRAFT,
        body: {
          ...newDraft,
          companyId,
          userId,
        },
      },
      {
        accept: () => console.log('done!'),
        reject: err => console.error(err),
      },
      {
        sendSignedMessage,
        cosmosFetch,
        log: console,
        send,
      },
    );
  });
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
