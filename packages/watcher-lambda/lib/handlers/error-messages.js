import {saveError} from '../models/error';

export default function({log}) {
  return async function errorHandler({correlationId, body}, {accept}) {
    log(`handling ${body.topic} message - ${correlationId}`);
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
