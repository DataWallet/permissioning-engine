// eslint-line-disable-next-line
import '../lib/config';

import {execSync} from 'child_process';
import debug from 'debug';
import {DASHBOARD_FRONT_END_URL} from '@datawallet/constants/urls';
import {createCategory} from '../lib/models/businsess-categories';
import {findUser} from '../lib/models/user';
import {forceClose} from '@datawallet/common/node/postgres/query';

const log = debug('admin-service:scripts');

const BUSINESS_CATEGORIES = [
  {
    title: 'Advertising/Marketing agencies',
    id: '9b53f2ce-3da7-4ecf-8cff-5c8ad393ed51',
  },
  {title: 'Shipping & packaging', id: '8d9174fa-ac0f-4216-bef3-c6e2454d9b8d'},
  {title: 'Legal', id: '77ba8f37-fbd3-4354-b308-ab350125795e'},
  {title: 'Health care', id: 'af143798-113b-48d1-95ab-d7fc9603a4ee'},
  {title: 'Mobility', id: 'af4cd9a5-18a2-4dac-a465-723c36d346cb'},
  {title: 'Data analytics', id: 'b4ae2b0c-7549-4eb5-a88e-62ecbffda67f'},
  {title: 'Insurance', id: '78e4b9b9-d0a0-4e47-9a66-febdd950ba95'},
  {title: 'Financial Institutions', id: '79c6b755-5d5f-4487-b96f-c2d70e5acb23'},
  {title: 'Advertising networks', id: '52304863-a442-4370-b06d-797aa943db39'},
  {title: 'Financial Institutions', id: 'ce90e3b1-4d88-4ac8-b674-51acfe999a04'},
  {
    title: 'Internet service providers',
    id: 'f2aaa044-c54e-4d30-a37b-f389985a27d1',
  },
  {title: 'Government entities', id: 'f88a13a2-94cd-4600-9eb5-045d9acdc0d0'},
  {
    title: 'Operating systems and platforms',
    id: '526bbb8d-a131-48e6-bfa6-665baca54319',
  },
  {title: 'Social networks', id: '5957b3f2-130a-47f3-bbd3-540204cc3fe0'},
  {
    title: 'Consumer data resellers',
    id: '74c6004a-c8ae-4b07-b993-7cac9562eb9f',
  },
];

const email = execSync('git config user.email')
  .toString('utf8')
  .trim();

async function main() {
  const {companyId} = await findUser({email});
  const categories = BUSINESS_CATEGORIES.map(({title, id}) => ({
    id,
    title,
    description: 'blabla',
  }));
  await createCategory({categories, companyId});
}

main()
  .then(() => {
    log('Business categories added!');
  })
  .catch(err => {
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
