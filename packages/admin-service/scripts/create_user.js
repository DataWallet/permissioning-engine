// eslint-line-disable-next-line
import '../lib/config';

import {execSync} from 'child_process';
import debug from 'debug';
import {DASHBOARD_FRONT_END_URL} from '@datawallet/constants/urls';
import {createUser, updateUser, findUser} from '../lib/models/user';
import {forceClose} from '@datawallet/common/node/postgres/query';

const name = execSync('git config user.name')
  .toString('utf8')
  .trim();
const email = execSync('git config user.email')
  .toString('utf8')
  .trim();
const password = 'password';
const companyName = process.env.COMPANY || 'Datawallet';
const role = 'owner';

const log = debug('admin-service:scripts');

async function main() {
  await createUser({
    companyName,
    email,
    name,
    password,
    role,
  });
  const {id} = await findUser({email});
  await updateUser(id, {
    confirmToken: null,
  });
}

main()
  .then(() => {
    log(`Success! Login via ${DASHBOARD_FRONT_END_URL}/login`);
  })
  .catch(err => {
    const okError = `User with email \`${email}\` already exists`;
    if (err.message === okError) {
      return;
    }
    log('Error!', err);
    return true;
  })
  .then(errored => {
    forceClose();
    process.exit(errored ? 1 : 0);
  });
