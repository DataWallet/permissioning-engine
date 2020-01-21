import {NewUserPrivateKey} from '@datawallet/bus-stop/lib/messages/user';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {createIfNotExists} from '../models/user';

export default async function handleNewPrivateKey(
  message,
  {accept, reject},
  {log},
) {
  const report = NewUserPrivateKey.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid NewUserPrivateKey message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {userId, privateKey} = NewUserPrivateKey.parse(message);
  try {
    await createIfNotExists({
      userId,
      privateKey,
    });
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
