import {Router} from 'express';
import passport from 'passport';
import {salesforce, runWaitingActions} from '../../providers';
import {PROVIDER_NAME} from '../../providers/salesforce';
import requiredSettingsMiddleware from './settings-middleware';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))

  .get('/statuses', async (req, res) => {
    res.json(
      await salesforce.getStatuses({
        companyId: req.user.companyId,
      }),
    );
  })
  .put('/', requiredSettingsMiddleware(PROVIDER_NAME), async (req, res) => {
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
  })
  .delete('/:action', async (req, res) => {
    const {action} = req.params;
    await salesforce.removeIntegration({
      companyId: req.user.companyId,
      serviceName: PROVIDER_NAME,
      action,
    });
    res.status(204).send();
  });

export default router;
