import {Router} from 'express';
import {findCompanyIdByCustomSubdomain, findById} from '../models/company';

const router = Router();
router.get('/company/:customSubdomain', async (req, res) => {
  const companyId = await findCompanyIdByCustomSubdomain(
    req.params.customSubdomain,
  );
  res.json(companyId);
});

router.get('/company/:id/public-data', async (req, res) => {
  const company = await findById(req.params.id);
  res.json(company.settings);
});

export default router;
