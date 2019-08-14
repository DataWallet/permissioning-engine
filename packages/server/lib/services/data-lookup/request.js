import debug from 'debug';
import {url} from '../../config';
import {createUser} from '../../helpers/user';
import sendEmail from '../../helpers/email';
import {confirmEmail} from '../../helpers/templates';

const log = debug('request-service:request');

async function sendConfirmationEmail(userID, {id, code}, callback) {
  const to = id;
  const subject = 'Your confirmation link from GM';
  const link = `${url.backend}/data-lookup/confirm?id=${userID}&email=${id}&code=${code}&callback=${callback}`;
  const body = confirmEmail(link);

  await sendEmail({to, subject, body});
}

export default async function request(req, res) {
  try {
    const user = await createUser(req.body);

    if (req.body.account) {
      // do not send the first email when triggering the request from the account flow
      // instead return the unique id associated with the request so we can move to the confirm page
      res.status(200).json({id: user.id});
    } else {
      await sendConfirmationEmail(user.id, user.emails[0], req.query.callback);
      res.status(200).send();
    }
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
