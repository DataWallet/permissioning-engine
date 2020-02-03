import {
  getAll as getCategories,
  getOne as getCategory,
} from '../models/category';

import {
  getByCategoryId as getUseCasesByCategoryId,
  getAllByUserId as getAllUseCasesByUserId,
} from '../models/use-case';

export async function getUseCasesAndCategoriesForUser({categoryId, userId}) {
  // TODO get category and use cases in one query
  const [category, useCases] = await Promise.all([
    getCategory(categoryId),
    getUseCasesByCategoryId(categoryId, userId),
  ]);

  if (category == null) {
    return null;
  }

  const {name, description} = category;

  return {
    id: categoryId,
    name,
    description,
    useCases,
  };
}

export {getAllUseCasesByUserId, getCategories};
