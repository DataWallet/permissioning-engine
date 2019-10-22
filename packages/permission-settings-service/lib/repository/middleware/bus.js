import * as useCaseCategoriesRepository from '../../services/use-case-categories/storage';

const repositoryMiddlewareFactory = () => () => ({
  repository: {
    ...useCaseCategoriesRepository,
  },
});

export default repositoryMiddlewareFactory;
