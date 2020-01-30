import {NewCompany} from '@datawallet/bus-stop/lib/messages/company';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {createCluster, getAll} from '../models/cluster';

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

  const parsedMessage = NewCompany.parse(message);
  const {id: companyId} = parsedMessage;
  let {cosmosRestUrl} = parsedMessage;
  if (!cosmosRestUrl) {
    // assign company to the first cluster we have
    // when we have more than one cluster we can revisit this
    const [defaultCluster] = await getAll();
    cosmosRestUrl = defaultCluster.cosmosRestUrl;
  }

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
