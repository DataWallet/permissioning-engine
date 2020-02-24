import {Router} from 'express';
import passport from 'passport';
import Source from '../models/source';
import Company from '../models/company';
import {stripe} from '../config';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .get('/', async (req, res) => {
    const {companyId} = req.user;
    res.json(await Source.findByCompanyId({companyId}));
  })
  .delete('/', async (req, res) => {
    const {
      user: {companyId},
      body: {id},
    } = req;
    const {stripeCustomerId} = await Company.findById(companyId);

    await stripe.customers.deleteSource(stripeCustomerId, id);

    res.sendStatus(204);
  });

export default router;
