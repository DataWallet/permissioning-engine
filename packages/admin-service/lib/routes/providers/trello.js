import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {trello, runWaitingActions} from '../../providers';
import requiredSettingsMiddleware from './settings-middleware';
import {handleChecklistItems} from '../checklist';
import {getAllByCompanyId} from '../../models/third-party-integrations';
import {findById} from '../../models/company';

const router = Router();

router
  .get(
    '/boards',
    wrapRoute(async (req, res) => {
      res.json(await trello.getBoards({userId: req.user.id}));
    }),
  )
  .get(
    '/boards/:boardId/lists',
    wrapRoute(async (req, res) => {
      res.json(
        await trello.getLists({
          boardId: req.params.boardId,
          userId: req.user.id,
        }),
      );
    }),
  )
  .put(
    '/',
    requiredSettingsMiddleware(trello.PROVIDER_NAME),
    wrapRoute(async (req, res) => {
      const {
        body: {
          requestType,
          selectedBoard,
          selectedInitialList,
          selectedFinalList,
          selectedSuccessList,
          selectedFailureList,
          selectedErrorList,
        },
        user: {companyId, id: userId},
      } = req;

      const [company, apiSettings] = await Promise.all([
        findById(companyId),
        getAllByCompanyId(companyId),
      ]);
      const newApiSettings = await trello.saveSettings({
        userId,
        requestType,
        selectedBoard,
        selectedInitialList,
        selectedFinalList,
        selectedSuccessList,
        selectedFailureList,
        selectedErrorList,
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

      await res.status(204).send();
    }),
  )
  .delete(
    '/:action',
    wrapRoute(async (req, res) => {
      const {
        params: {action},
        user: {companyId},
      } = req;
      await trello.removeIntegration({
        companyId,
        action,
      });
      res.status(204).send();
    }),
  )
  .post(
    '/boards',
    wrapRoute(async (req, res) => {
      const boards = await trello.createBoardFromTemplate({
        userId: req.user.id,
        companyId: req.user.companyId,
      });
      res.json(boards).status(201);
    }),
  );

export default router;
