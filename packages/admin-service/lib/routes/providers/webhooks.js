import {Router} from 'express';
import passport from 'passport';
import {webhooks, runWaitingActions} from '../../providers';
import {PROVIDER_NAME} from '../../providers/webhooks';
import {removeSettings} from '../../models/third-party-integrations';
import requiredSettingsMiddleware from './settings-middleware';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .put('/', requiredSettingsMiddleware(PROVIDER_NAME), async (req, res) => {
    const {
      user: {companyId, id: userId},
      body: {requestType, url},
    } = req;
    // todo body check

    await webhooks.saveSettings({
      userId,
      requestType,
      url,
    });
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
