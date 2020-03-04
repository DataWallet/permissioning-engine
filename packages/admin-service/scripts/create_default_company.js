import {send} from '@datawallet/bus-stop';
import {NewCompany} from '@datawallet/bus-stop/lib/messages/company';
import {createCompanyWithId} from '../lib/models/company';

const companyName = process.argv[2];
const cosmosRestUrl = process.argv[3];

(async function main() {
  if (!companyName || !cosmosRestUrl) {
    return Promise.reject(new Error('Invalid create company parameters'));
  }

  const company = await createCompanyWithId({
    id: process.env.COMPANY_ID || '00000000-0000-0000-0000-000000000000',
    name: companyName,
  });
  await send(NewCompany.serialize({id: company.id, cosmosRestUrl}));
})()
  .then(() => process.exit(0))
  .catch(e => {
    console.error(e.message);
    process.exit(1);
  });
