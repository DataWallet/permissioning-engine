import {Router} from 'express';
import {findCompanyIdByCustomSubdomain} from '../models/company';

const router = Router();
router.get('/company/:customSubdomain', async (req, res) => {
  const companyId = await findCompanyIdByCustomSubdomain(
    req.params.customSubdomain,
  );
  res.json(companyId);
});

export default router;
