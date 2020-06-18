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

    const {
      requestType,
      requestStatus,
      addresses,
      companyId,
      createdAt,
      updatedAt,
      phones,
      status,
      emails,
      identity,
      rectify,
    } = user;

    res.status(200).json({
      requestType,
      requestStatus,
      id,
      companyId,
      createdAt,
      updatedAt,
      status,
      addresses,
      emails: emails.map(p => omit(p, 'code')),
      phones: phones.map(p => omit(p, 'code')),
      identity: identity || {},
      rectify,
    });
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
