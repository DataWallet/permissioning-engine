import debug from 'debug';
import {STATUSES} from '@datawallet/constants/cosmos';
import sendEmail from '../helpers/email';
import {dataEmail, noDataEmail} from '../helpers/templates';
import {getRequests} from '../models/request';
import {getUserByEmail} from '../models/user';
import {url} from '../config';

const log = debug('request-service:retrieve');

export default async function secureLink(req, res) {
  try {
    const {id: email} = req.body;
    const user = await getUserByEmail(email);

    if (!user) {
      // dont indicate to potentially malicious person the user
      // doesnt exist in our db
      res.status(200).send();
      return;
    }

    const requests = await getRequests(user.id);
    if (requests.length === 0) {
      res.status(200).send();
      return;
    }

    const latestRequest = requests[requests.length - 1];
    const hasData = latestRequest.status === STATUSES.DATA_FOUND;
    // const isPending = latestRequest.status === STATUSES.PENDING;

    await sendEmail({
      to: email,
      subject: 'Your data lookup',
      body: hasData
        ? await dataEmail(
            `${url.frontend}/requests/${requests[requests.length - 1].requestId}?uid=${user.id}`,
            user.date,
            user.companyId,
          )
        : await noDataEmail(user.date, user.companyId),
    });

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
