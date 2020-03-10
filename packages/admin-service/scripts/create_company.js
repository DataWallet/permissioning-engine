import {send} from '@datawallet/bus-stop';
import {NewCompany} from '@datawallet/bus-stop/lib/messages/company';
import {createCompany} from '../lib/models/company';
import {query} from '@datawallet/common/node/postgres/query';

const companyName = process.argv[2];
const cosmosRestUrl = process.argv[3];

(async function main() {
  if (!companyName || !cosmosRestUrl) {
    return Promise.reject(new Error('Invalid create company parameters'));
  }

  const company = await createCompany({name: companyName}, query);
  await send(NewCompany.serialize({id: company.id, cosmosRestUrl}));
})()
  .then(() => process.exit(0))
  .catch(e => {
    console.error(e.message);
    process.exit(1);
  });
