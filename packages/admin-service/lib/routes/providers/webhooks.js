import {Router} from 'express';
import {webhooks} from '../../providers';
import {PROVIDER_NAME} from '../../providers/webhooks';
import {removeSettings} from '../../models/third-party-integrations';

const router = Router();

router.put('/', async (req, res) => {
  const {requestType, url} = req.body;
  // todo body check

  await webhooks.saveSettings({
    userId: req.user.id,
    requestType,
    url,
  });
  res.status(204).send();
});

router.delete('/:action', async (req, res) => {
  const {action} = req.params;
  await removeSettings({
    companyId: req.user.companyId,
    serviceName: PROVIDER_NAME,
    action,
  });
  res.status(204).send();
});

export default router;
