import {NewCompany} from '@datawallet/bus-stop/lib/messages/company';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {createCluster} from '../models/cluster';

export default async function newCompany(message, {accept, reject}, {log}) {
  const report = NewCompany.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid NewCompany message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {id: companyId, cosmosRestUrl} = NewCompany.parse(message);

  try {
    await createCluster({
      companyId,
      cosmosRestUrl,
    });
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
