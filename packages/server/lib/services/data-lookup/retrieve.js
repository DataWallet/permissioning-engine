import debug from 'debug';
import {getUser} from '../../helpers/user';

const log = debug('request-service:retrieve');

export default async function retrieve(req, res) {
  try {
    const {id} = req.query;
    const user = await getUser(id);

    if (!user) {
      throw new Error(`user ${id} does not exist`);
    }

    log(`user ${id} found`);

    res.status(200).json(user);
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
