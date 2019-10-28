import {Router} from 'express';
import debug from 'debug';

import {unwrapOBM, writeACK} from '../../providers/salesforce/soap';
import {handleWebhook} from '../../providers/salesforce/webhook';

const log = debug('dashboard-server:salesforce');

const webhooks = Router();
webhooks.post('/soap', async (req, res) => {
  try {
    const task = unwrapOBM(req.body);

    if (!task) {
      throw new Error('Could not read Task object');
    }

    // @TODO do something related to the task
    log(task);

    await handleWebhook(task);

    // confirm the transaction by sending Ack=true
    res.send(writeACK(true));
  } catch (e) {
    log(e);
    // ask for a new transaction by sending Ack=false
    res.send(writeACK(false));
  }
});

export default webhooks;
