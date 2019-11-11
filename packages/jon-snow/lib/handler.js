import {saveError} from './models/error';

export default async function({correlationId, body}, {accept}) {
  const {logs, error} = body;
  await saveError(correlationId, logs, error);
  accept();
}
