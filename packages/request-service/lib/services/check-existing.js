import debug from 'debug';
import {CONFIRMED} from '@datawallet/common/shared/request-service-statuses';
import {getUserByEmail} from '../models/user';
import {sendRelevantEmail} from '../handlers/update-request';

const log = debug('request-service:request');

export default async function checkExisting(req, res) {
  const {email} = req.body;
  res.status(201).send();

  try {
    const user = await getUserByEmail(email);
    if (user && user.emails && user.emails[0].status === CONFIRMED) {
      await sendRelevantEmail(user);
    }
  } catch (e) {
    log(`error: ${e.message}`);
  }
}
