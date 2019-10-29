import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {
  createRole,
  setUserIdentity,
  addAccountToRole,
} from '../../packages/server/lib/services/rbac';

import {
  NewPublishedDraft,
  PublishedDraftSuccess,
} from '@datawallet/bus-stop/lib/messages/draft';
import {
  sendSignedMessage,
  adminData,
} from '../../packages/signing-service/lib/services/cosmos/send-signed-message';
import {
  createMessagesFromDraft,
  addSenderToMessages,
} from '../../packages/signing-service/lib/handlers/new-published-draft';
import handleUpdateUseCaseCategories from '../../packages/permission-settings-service/lib/services/use-case-categories/handlers/published-draft-success';
import repositoryMiddlewareFactory from '../../packages/permission-settings-service/lib/repository/middleware/bus';

const {readFile} = promises;

const files = ['roles.json', 'draft.json'];

async function run(msg, cb) {
  process.stdout.write('\n' + msg);
  const now = Date.now();
  if (typeof cb === 'function') await cb();
  else await cb;
  process.stdout.write(`${chalk.green('OK')} ${Date.now() - now}ms`);
}

/**
 * 1. add roles
 * 2. add users to roles
 * 3. set user identity
 * 4. add use cases
 * 5. add data point groups
 * 6. assign data point groups to use cases
 * 7. add categories
 */
async function main() {
  console.log(`\n${chalk.whiteBright('Creating demo data in Cosmos...')}`);

  const [roles, draft] = await Promise.all(
    files.map(file =>
      readFile(join(__dirname, file))
        .then(b => b.toString())
        .then(s => JSON.parse(s)),
    ),
  );

  // create roles
  for (const role of roles) {
    const rLog = `adding ${role.name} role... `;
    await run(rLog, createRole(role.name, role.description));
  }

  // add users to roles
  for (const role of roles) {
    for (const account of role.accounts) {
      const uLog = `adding ${account.address} to ${role.name}...`;
      await run(uLog, addAccountToRole(role.name, account.address));

      const iLog = `setting identity for ${account.address}...`;
      await run(
        iLog,
        setUserIdentity(account.username, account.address, false),
      );
    }
  }

  const dLog = `publishing draft`;
  await run(dLog, async () => {
    const messages = createMessagesFromDraft(
      {dataPointGroups: [], useCases: []},
      draft,
    );
    await sendSignedMessage(
      addSenderToMessages(messages, adminData.cosmosAddress),
      'http://localhost:1317',
    );
  });

  const migrationsDir = join(
    __dirname,
    '../../packages/permission-settings-service/lib/database/migrations',
  );
  const {default: migrate} = await import(
    '../../packages/common/node/postgres/migrations'
  );
  await migrate('permission_settings.', migrationsDir, () => {});

  await run('saving categories', async () => {
    const message = PublishedDraftSuccess.serialize(draft);
    await handleUpdateUseCaseCategories(
      message,
      {
        accept: () => {},
        reject: () => {
          throw new Error('unable to update use case categories');
        },
      },
      {
        ...repositoryMiddlewareFactory()(),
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
