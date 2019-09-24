import {Router} from 'express';
import passport from 'passport';
import debug from 'debug';

import {salesforce} from '../../providers';
import {unwrapOBM, writeACK} from '../../providers/salesforce/soap';

const log = debug('dashboard-server:salesforce');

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

router.post('/soap', (req, res) => {
  // get the obm as an object
  const task = unwrapOBM(req.body);

  if (task) {
    // @TODO do something related to the task
    log(task);

    // confirm the transaction by sending Ack=true
    res.send(writeACK(true));
  } else {
    // ask for a new transaction by sending Ack=false
    res.send(writeACK(false));
  }
});

export default router;
