import passport from 'passport';
import {Router} from 'express';
import * as trello from '../providers/trello';

const router = Router();

router.get(
  '/trello/boards',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(await trello.getBoards({userId: req.user}));
  },
);
router.get(
  '/trello/boards/:boardId/lists',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(
      await trello.getLists({boardId: req.params.boardId, userId: req.user}),
    );
  },
);

router.get(
  '/trello',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(await trello.getSettings({userId: req.user}));
  },
);

router.put(
  '/trello',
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

    await trello.saveSettings({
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
