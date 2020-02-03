import {getBusinessCategoriesForUser} from '../services/business-categories';

// eslint-disable-next-line import/prefer-default-export
export const routes = {
  'GET /': async (req, res) => {
    const {companyId, userId} = req.user;

    const json = await getBusinessCategoriesForUser({userId, companyId});

    res.json(json);
  },
};
