import debug from 'debug';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {send} from '@datawallet/bus-stop';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import getPublicData from '../helpers/company-data';
import {createUser} from '../models/user';
import sendEmail from '../helpers/email';
import {doNotSellEmail} from '../helpers/templates';

const log = debug('request-service:request');

async function sendRequestSuccessfulEmail({companyId, email}) {
  const publicData = await getPublicData(companyId);
  const subject = `Your do not sell request to ${publicData.name} has been received successfully`;
  const body = await doNotSellEmail({companyId});
  await sendEmail({to: email, subject, body});
}

export default async function doNotSell(req, res) {
  const {email, companyId} = req.body;
  try {
    const user = await createUser({
      companyId,
      emails: [email],
      requestType: ACTIONS.DO_NOT_SELL,
    });

    await send(
      NewRequest.serialize({
        requestId: user.id,
        userId: user.id,
        companyId,
        correlationId: req.traceId,
        type: ACTIONS.DO_NOT_SELL,
        payload: {email, dataPointGroupIds: ['*']},
      }),
    );
    await sendRequestSuccessfulEmail({email, companyId});
    res.status(200).send();
  } catch (e) {
    log(`error: ${e.message}`);
    res.status(500).json({error: e.message});
  }
}
