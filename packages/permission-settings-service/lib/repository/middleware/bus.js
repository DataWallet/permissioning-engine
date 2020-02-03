import * as useCaseCategoriesRepository from '../../models/category';

const repositoryMiddlewareFactory = () => (
  _unused1,
  _unused2,
  previousMiddlewares,
) => ({
  ...previousMiddlewares,
  repository: {
    ...useCaseCategoriesRepository,
  },
});

export default repositoryMiddlewareFactory;
