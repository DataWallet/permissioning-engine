import {Router} from 'express';
import passport from 'passport';
import debug from 'debug';

import {salesforce} from '../../providers';
import {unwrapOBM, writeACK} from '../../providers/salesforce/soap';
import {handleWebhook} from '../../providers/salesforce/webhook';

const log = debug('dashboard-server:salesforce');

const router = Router();

router.get(
  '/statuses',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(
      await salesforce.getStatuses({
        userId: req.user,
      }),
    );
  },
);

router.put(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {
      requestType,
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    } = req.body;
    // todo body check

    await salesforce.saveSettings({
      userId: req.user,
      requestType,
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    });
    res.status(204).send();
  },
);

router.post('/soap', async (req, res) => {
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
    // ask for a new transaction by sending Ack=false
    res.send(writeACK(false));
  }
});

export default router;
