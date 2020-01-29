import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {trello, runWaitingActions} from '../../providers';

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
  const {
    user: {companyId, id: userId},
  } = req;
  // todo body check

  await trello.saveSettings({
    userId,
    requestType,
    selectedBoard,
    selectedInitialList,
    selectedFinalList,
    selectedSuccessList,
    selectedFailureList,
    selectedErrorList,
  });

  await runWaitingActions(companyId, requestType);

  await res.status(204).send();
});

router.delete('/:action', async (req, res) => {
  const {
    params: {action},
    user: {companyId},
  } = req;
  await trello.removeIntegration({
    companyId,
    action,
  });
  res.status(204).send();
});

export default router;
