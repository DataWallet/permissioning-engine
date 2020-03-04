import {Router} from 'express';
import {webhooks, runWaitingActions} from '../../providers';
import {PROVIDER_NAME} from '../../providers/webhooks';
import {
  getAllByCompanyId,
  removeSettings,
} from '../../models/third-party-integrations';
import requiredSettingsMiddleware from './settings-middleware';
import {handleChecklistItems} from '../checklist';
import {findById} from '../../models/company';

const router = Router();

router
  .put('/', requiredSettingsMiddleware(PROVIDER_NAME), async (req, res) => {
    const {
      user: {companyId, id: userId},
      body: {requestType, url},
    } = req;

    const [company, apiSettings] = await Promise.all([
      findById(companyId),
      getAllByCompanyId(companyId),
    ]);
    const newApiSettings = await webhooks.saveSettings({
      userId,
      requestType,
      url,
    });

    await handleChecklistItems(
      companyId,
      {
        ...company,
        apiSettings,
      },
      {
        ...company,
        apiSettings: newApiSettings,
      },
      {
        correlationId: req.traceId,
      },
    );
    await runWaitingActions(companyId, requestType);

    res.status(204).send();
  })
  .delete('/:action', async (req, res) => {
    const {action} = req.params;
    await removeSettings({
      companyId: req.user.companyId,
      serviceName: PROVIDER_NAME,
      action,
    });
    res.status(204).send();
  });

export default router;
