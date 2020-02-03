import passport from 'passport';
import buildRouter from '@datawallet/common/node/express-middleware/build-router';

import * as activity from './activity';
import * as businessCategories from './business-categories';
import * as choices from './choices';
import * as dataPointGroups from './data-point-groups';
import * as requests from './requests';
import * as useCases from './use-cases';
import * as user from './user';

export default buildRouter(
  {
    '/activity': activity,
    '/business-categories': businessCategories,
    '/choices': choices,
    '/data-point-groups': dataPointGroups,
    '/requests': requests,
    '/use-cases': useCases,
    '/users': user,
  },
  [passport.authenticate('jwt', {session: false})],
);
