import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {hubspot, runWaitingActions} from '../../providers';
import {PROVIDER_NAME} from '../../providers/hubspot';
import {findById} from '../../models/company';
import {
  removeSettings,
  getAllByCompanyId,
} from '../../models/third-party-integrations';
import requiredSettingsMiddleware from './settings-middleware';
import {handleChecklistItems} from '../checklist';

const router = Router();

router
  .get(
    '/properties',
    wrapRoute(async (req, res) => {
      res.json(
        await hubspot.getProperties({
          companyId: req.user.companyId,
        }),
      );
    }),
  )
  .put(
    '/',
    requiredSettingsMiddleware(PROVIDER_NAME),
    wrapRoute(async (req, res) => {
      const {
        body: {requestType, synced, customProps},
        user: {companyId},
      } = req;

      const [company, apiSettings] = await Promise.all([
        findById(companyId),
        getAllByCompanyId(companyId),
      ]);
      const newApiSettings = await hubspot.saveSettings({
        companyId,
        requestType,
        synced,
        customProps,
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
    }),
  )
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
