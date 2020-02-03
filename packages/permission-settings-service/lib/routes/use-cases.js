import {
  getUseCasesAndCategoriesForUser,
  getAllUseCasesByUserId,
  getCategories,
} from '../services/use-cases';

// eslint-disable-next-line import/prefer-default-export
export const routes = {
  'GET /': async (req, res) => {
    const {companyId, userId} = req.user;

    const json = await getAllUseCasesByUserId({companyId, userId});

    res.json(json);
  },
  'GET /categories': async (req, res) => {
    const {companyId} = req.user;

    const categories = await getCategories(companyId);

    res.json(categories);
  },
  'GET /categories/:categoryId': async (req, res) => {
    const {
      user: {userId},
      params: {categoryId},
    } = req;

    const json = await getUseCasesAndCategoriesForUser({userId, categoryId});

    return json ? res.json(json) : res.status(404).send();
  },
};
