import * as useCaseCategoriesRepository from '../../services/use-case-categories/storage';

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
