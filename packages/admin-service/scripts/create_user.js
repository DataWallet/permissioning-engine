// eslint-line-disable-next-line
import '../lib/config';

import {execSync} from 'child_process';
import debug from 'debug';
import {DASHBOARD_FRONT_END_URL} from '@datawallet/constants/urls';
import {createUser, updateUser, findUser} from '../lib/models/user';
import {forceClose} from '@datawallet/common/node/postgres/query';
import {send} from '@datawallet/bus-stop';
import {NewCompanyVerified} from '@datawallet/bus-stop/lib/messages/company';
import {ChangeCanDeployDraft} from '@datawallet/bus-stop/lib/messages/roles';
import {activateTokenForUser} from '../lib/models/activation-token';

const name = execSync('git config user.name')
  .toString('utf8')
  .trim();
const email = execSync('git config user.email')
  .toString('utf8')
  .trim();
const password = 'password';
// const companyName = process.env.COMPANY || 'Datawallet';
const companyId =
  process.env.COMPANY_ID || '00000000-0000-0000-0000-000000000000';
const role = 'owner';

const log = debug('admin-service:scripts');

async function main() {
  await createUser({
    companyId,
    email,
    name,
    password,
    role,
  });
  const {id} = await findUser({email});
  await activateTokenForUser(id);

  await send(
    NewCompanyVerified.serialize({
      id: companyId,
      email,
    }),
  );

  const hasPermissionToDeploy = true;
  await send(
    ChangeCanDeployDraft.serialize({
      userId: id,
      permission: hasPermissionToDeploy,
      companyId,
      correlationId: 'cli:create_user:' + process.env.hostname,
    }),
  );
}

main()
  .then(() => {
    console.log(`Success! Login via ${DASHBOARD_FRONT_END_URL}/login`);
  })
  .catch(err => {
    const okError = `User with email \`${email}\` already exists`;
    if (err.message === okError) {
      return;
    }
    console.log('Error!', err);
    return true;
  })
  .then(errored => {
    forceClose();
    process.exit(errored ? 1 : 0);
  });
