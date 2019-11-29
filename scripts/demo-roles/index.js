import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import * as msgs from '../../packages/signing-service/lib/services/cosmos/messages';
import {sendSignedMessageFactory} from '../../packages/signing-service/lib/services/cosmos/send-signed-message';

const {readFile} = promises;

const file = 'roles.json';

async function run(msg, cb) {
  process.stdout.write('\n' + msg);
  const now = Date.now();
  if (typeof cb === 'function') await cb();
  else await cb;
  process.stdout.write(`${chalk.green('OK')} ${Date.now() - now}ms`);
}

const cosmosRestUrl = process.env.COSMOS_REST_URL || 'http://localhost:1317';
const companyId =
  process.env.COMPANY_ID || '00000000-0000-0000-0000-000000000000';
const sendSignedMessage = sendSignedMessageFactory({cosmosRestUrl, companyId});

/**
 * 1. add roles
 * 2. add users to roles
 * 3. set user identity
 */
async function main() {
  console.log(`\n${chalk.whiteBright('Creating demo data in Cosmos...')}`);

  const roles = await readFile(join(__dirname, file))
    .then(b => b.toString())
    .then(s => JSON.parse(s));

  // create roles
  for (const role of roles) {
    const rLog = `adding ${role.name} role... `;
    await run(
      rLog,
      sendSignedMessage(
        msgs.MsgCreateRole({name: role.name, description: role.description}),
      ),
    );
  }

  // add users to roles
  for (const role of roles) {
    for (const account of role.accounts) {
      const uLog = `adding ${account.address} to ${role.name}...`;
      await run(
        uLog,
        sendSignedMessage(
          msgs.MsgSetAccountInRole({
            role: role.name,
            account: account.address,
            hasRole: true,
          }),
        ),
      );

      const iLog = `setting identity for ${account.address}...`;
      await run(
        iLog,
        sendSignedMessage(
          msgs.MsgSetUserIdentity({
            user: account.username,
            address: account.address,
            disabled: false,
          }),
        ),
      );
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
