import {saveMessage} from '../models/message';

export default function({log}) {
  return async function allMessagesHandler({correlationId, body}, {accept}) {
    log(`handling ${body.topic} message - ${correlationId}`);
    await saveMessage({correlationId, body});
    accept();
  };
}
