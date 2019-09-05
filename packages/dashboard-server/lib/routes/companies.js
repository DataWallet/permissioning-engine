import {Router} from 'express';
import {getAll, getOne} from '../models/company';

const router = Router();

router.get('/', async (req, res) => {
  const companies = await getAll();
  res.json(companies);
});

router.get('/:companyId', async (req, res) => {
  const company = await getOne(req.params.companyId);
  res.json(company);
});

export default router;
