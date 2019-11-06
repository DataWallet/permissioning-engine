import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {
  createRole,
  setUserIdentity,
  addAccountToRole,
} from '../../packages/server/lib/services/rbac';
import {
  sendSignedMessageFactory,
  adminData,
} from '../../packages/signing-service/lib/services/cosmos/send-signed-message';
import {
  createMessagesFromDraft,
  addSenderToMessages,
} from '../../packages/signing-service/lib/handlers/new-published-draft';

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
 * 4. add data sources
 * 4. add data point groups
 * 5. add use cases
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

  const sendSignedMessage = sendSignedMessageFactory('http://localhost:1317');
  const dLog = `publishing draft`;
  await run(dLog, async () => {
    const messages = createMessagesFromDraft(
      {dataSources: [], dataPointGroups: [], useCases: []},
      draft,
    );
    console.log({messages});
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
