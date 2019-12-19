import debug from 'debug';
import omit from 'lodash/omit';
import {getUser} from '../models/user';

const log = debug('request-service:retrieve');

export default async function retrieve(req, res) {
  try {
    const {id} = req.query;
    const user = await getUser(id);

    if (!user) {
      throw new Error(`user ${id} does not exist`);
    }

    log(`user ${id} found`);

    const {addresses, companyId, date, phones, status, emails, identity} = user;
    res.status(200).json({
      id,
      companyId,
      date,
      status,
      addresses,
      emails: emails.map(p => omit(p, 'code')),
      phones: phones.map(p => omit(p, 'code')),
      identity: identity || {},
    });
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
