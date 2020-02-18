import {Router} from 'express';
import {salesforce, runWaitingActions} from '../../providers';
import {PROVIDER_NAME} from '../../providers/salesforce';
import requiredSettingsMiddleware from './settings-middleware';
import handleChecklist from '../checklist';
import {getAllByCompanyId} from '../../models/third-party-integrations';

const router = Router();

router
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

    const oldCompanyApiSettings = await getAllByCompanyId(companyId);
    const newCompanyApiSettings = await salesforce.saveSettings({
      companyId,
      requestType,
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    });
    await runWaitingActions(companyId, requestType);
    await handleChecklist({oldCompanyApiSettings}, {newCompanyApiSettings});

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
