import {saveMessage} from '../models/message';

export default function({log, topic}) {
  return async function allMessagesHandler({correlationId, body}, {accept}) {
    log(`handling ${topic} message - ${correlationId}`);
    await saveMessage({correlationId, body});
    accept();
  };
}
