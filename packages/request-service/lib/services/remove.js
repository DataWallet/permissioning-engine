import debug from 'debug';
import {getUser, updateUserColumn} from '../models/user';

const log = debug('request-service:remove');

export default async function remove(req, res) {
  try {
    const {id, email, phone} = req.body;
    const user = await getUser(id);

    if (!user) {
      throw new Error(`user ${id} does not exist`);
    }

    if (email) {
      await updateUserColumn(
        id,
        'emails',
        user.emails.filter(e => e.id !== email),
      );
    } else if (phone) {
      await updateUserColumn(
        id,
        'phones',
        user.phones.filter(e => e.id !== phone),
      );
    }

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
