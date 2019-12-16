import {Router} from 'express';
import passport from 'passport';
import {salesforce} from '../../providers';
import {PROVIDER_NAME} from '../../providers/trello';
import {removeSettings} from '../../models/third-party-integrations';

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
      requestType,
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    } = req.body;
    // todo body check

    await salesforce.saveSettings({
      companyId: req.user.companyId,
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
