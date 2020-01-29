import {Router} from 'express';
import passport from 'passport';
import {salesforce, runWaitingActions} from '../../providers';
import {PROVIDER_NAME} from '../../providers/trello';

const router = Router();

router.get(
  '/statuses',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(
      await salesforce.getStatuses({
        companyId: req.user.companyId,
      }),
    );
  },
);

router.put(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {
      user: {companyId},
      body: {
        requestType,
        taskPrefix,
        initialStatus,
        finalStatus,
        successStatus,
        failureStatus,
      },
    } = req;
    // todo body check

    await salesforce.saveSettings({
      companyId,
      requestType,
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    });
    await runWaitingActions(companyId, requestType);

    res.status(204).send();
  },
);

router.delete('/:action', async (req, res) => {
  const {action} = req.params;
  await salesforce.removeIntegration({
    companyId: req.user.companyId,
    serviceName: PROVIDER_NAME,
    action,
  });
  res.status(204).send();
});

export default router;
