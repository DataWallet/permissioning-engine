import {Router} from 'express';
import passport from 'passport';

import {salesforce} from '../../providers';

const router = Router();

router.get(
  '/boards',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const boards = await salesforce.getBoards({userId: req.user});
    res.json(boards);
  },
);
router.get(
  '/boards/:boardId/lists',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(
      await salesforce.getLists({
        boardId: req.params.boardId,
        userId: req.user,
      }),
    );
  },
);

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(await salesforce.getSettings({userId: req.user}));
  },
);

router.put(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {
      requestType,
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
    } = req.body;
    // todo body check

    await salesforce.saveSettings({
      userId: req.user,
      requestType,
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
    });
    res.status(204).send();
  },
);

export default router;
