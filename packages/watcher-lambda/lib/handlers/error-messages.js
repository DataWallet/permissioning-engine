import {saveError} from '../models/error';

export default async function({correlationId, body}, {accept}) {
  const {
    logs,
    error: {message, stack},
    originalMessage,
  } = body;
  await saveError({
    correlationId,
    logs,
    originalMessage,
    errorMessage: message,
    errorStack: stack,
  });
  accept();
}
