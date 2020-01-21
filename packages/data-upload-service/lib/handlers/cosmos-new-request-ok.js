import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import * as requests from '../models/requests';

export default async function handleCosmosNewRequestOk(
  message,
  {accept, reject},
  {log},
) {
  try {
    const report = CosmosNewRequestOk.validate(message);
    if (report.hasErrors) {
      reject({
        condition: PRECONDITION_FAILED,
        description: report.toString(),
      });
      return;
    }

    const {requestId, companyId, userId, publicKey} = CosmosNewRequestOk.parse(
      message,
    );

    await requests.insertOne({requestId, companyId, userId, publicKey});

    accept();
  } catch (e) {
    log.error(e);
  }
}
