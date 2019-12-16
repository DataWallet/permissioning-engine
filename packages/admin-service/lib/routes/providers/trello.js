import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {trello} from '../../providers';
import {PROVIDER_NAME} from '../../providers/trello';
import {removeSettings} from '../../models/third-party-integrations';

const router = Router();
router.get(
  '/boards',
  wrapRoute(async (req, res) => {
    res.json(await trello.getBoards({userId: req.user.id}));
  }),
);

router.get(
  '/boards/:boardId/lists',
  wrapRoute(async (req, res) => {
    res.json(
      await trello.getLists({boardId: req.params.boardId, userId: req.user.id}),
    );
  }),
);

router.put('/', async (req, res) => {
  const {
    requestType,
    selectedBoard,
    selectedInitialList,
    selectedFinalList,
    selectedSuccessList,
    selectedFailureList,
    selectedErrorList,
  } = req.body;
  const {user} = req;
  // todo body check

  await trello.saveSettings({
    userId: user.id,
    requestType,
    selectedBoard,
    selectedInitialList,
    selectedFinalList,
    selectedSuccessList,
    selectedFailureList,
    selectedErrorList,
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
