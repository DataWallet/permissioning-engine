import {Router} from 'express';
import passport from 'passport';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {send} from '@datawallet/bus-stop/lib';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {createRequest, getRequests} from './models/request';
import {getPublicIds} from '../use-cases/models/data-point-group';
import {
  createManyUseCase,
  getChoicesByUserIdAndUseCasePublicId,
} from '../choices/models/choice';
import {getUseCasesForDataPointGroupIds} from '../use-cases/models/use-case';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))

  .get(
    '/:user/data-point-group-requests',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {userId} = req.user;
      const requests = await getRequests({userId});
      res.json(requests);
    }),
  )
  .post(
    '/:user/data-point-group-requests',
    wrapRoute(async (req, res) => {
      const {user: userId} = req.params;
      const {companyId} = req.user;
      const {dataPointGroupIds, action} = req.body;

      const request = await createRequest({
        userId,
        action,
        dataPointGroupIds,
      });

      const publicIds = await getPublicIds(dataPointGroupIds);

      if (action === ACTIONS.DELETE) {
        const useCases = await getUseCasesForDataPointGroupIds({
          dataPointGroupIds: publicIds,
          companyId,
        });

        const choices = await getChoicesByUserIdAndUseCasePublicId({
          userId,
          useCasePublicIds: useCases.map(x => x.publicId),
        });

        const [optedInChoices, optedOutChoices] = R.partition(
          R.prop('isOptedIn'),
          choices,
        );

        const relevantUseCases = useCases.filter(uc => {
          const isOptedIn = optedInChoices.some(
            choice => choice.choosableId === uc.publicId,
          );
          if (isOptedIn) {
            return true;
          }
          const hasNoChoice = optedOutChoices.every(
            choice => choice.choosableId !== uc.publicId,
          );
          return hasNoChoice && uc.defaultSetting === true;
        });

        if (relevantUseCases.length > 0) {
          await createManyUseCase({
            userId,
            companyId,
            isOptedIn: false,
            useCases: relevantUseCases,
          });
          // TODO: opt out user on chain
        }
      }

      await send(
        NewRequest.serialize({
          userId,
          companyId,
          requestId: request.id,
          type: action,
          payload: {
            dataPointGroupIds: publicIds,
          },
          correlationId: req.traceId,
        }),
      );

      res.status(201).send();
    }),
  );

export default router;
