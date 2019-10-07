import {Router} from 'express';
import {webhooks} from '../../providers';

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

export default router;
