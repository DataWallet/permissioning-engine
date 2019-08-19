import debug from 'debug';
import sendEmail from '../../helpers/email';
import {dataEmail, noDataEmail} from '../../helpers/templates';
import {getUserByEmail} from '../../helpers/user';
import {url} from '../../config';

const log = debug('request-service:retrieve');

export default async function secureLink(req, res) {
  try {
    const {id: email} = req.body;
    const user = await getUserByEmail(email);

    if (!user) {
      throw new Error(`No reference to user ${email} found`);
    }

    // @TODO how to actually check that data was found ?
    const hasData = Boolean(user.data);

    await sendEmail({
      to: email,
      subject: 'Your data lookup',
      body: hasData
        ? dataEmail(`${url.frontend}/data/${user.id}`, user.date)
        : noDataEmail(user.date),
    });

    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
