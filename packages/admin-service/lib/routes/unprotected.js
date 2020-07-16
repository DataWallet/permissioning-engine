import {Router} from 'express';
import {findCompanyIdByCustomSubdomain, findById} from '../models/company';

const router = Router();
router.get('/company/:customSubdomain', async (req, res) => {
  const companyId = await findCompanyIdByCustomSubdomain(
    req.params.customSubdomain,
  );
  if (!companyId) {
    res.status(404).send();
    return;
  }
  res.json(companyId);
});

router.get('/company/:id/public-data', async (req, res) => {
  const company = await findById(req.params.id);
  if (!company) {
    res.status(404).send();
    return;
  }
  res.json({name: company.name, ...company.settings});
});

router.get('/company/:id/personalization', async (req, res) => {
  const company = await findById(req.params.id);
  if (!company) {
    res.status(404).send();
    return;
  }
  res.json(company.personalization);
});

export default router;
