import {saveError} from '../models/error';

export default function({log, topic}) {
  return async function errorHandler({correlationId, body}, {accept}) {
    log(`handling ${topic} message - ${correlationId}`);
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
  };
}
