import debug from 'debug';
import {getUser, updateUser} from '../../helpers/user';

const log = debug('request-service:remove');

export default async function remove(req, res) {
  try {
    const {id, email, phone} = req.body;
    const user = await getUser(id);

    if (!user) {
      throw new Error(`user ${id} does not exist`);
    }

    if (email) {
      user.emails = user.emails.filter(e => e.id !== email);
    } else if (phone) {
      user.phones = user.phones.filter(p => p.id !== phone);
    }

    await updateUser(id, user);

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
