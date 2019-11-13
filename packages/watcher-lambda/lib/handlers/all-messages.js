import {saveMessage} from '../models/message';

export default async function({correlationId, body}, {accept}) {
  await saveMessage({correlationId, body});
  accept();
}
