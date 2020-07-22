import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {send} from '@datawallet/bus-stop/lib';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';

import {createRequest, getRequests} from '../models/request';
import {getPublicIds} from '../models/data-point-group';
import {
  createManyUseCase,
  getChoicesByUserIdAndUseCasePublicId,
} from '../models/choice';
import {getUseCasesForDataPointGroupIds} from '../models/use-case';

export {getRequests};

export async function createRequestAndCosmosAction({
  traceId,
  userId,
  companyId,
  dataPointGroupIds,
  rectify,
  action,
}) {
  const request = await createRequest({
    userId,
    action,
    dataPointGroupIds,
    data: {rectify},
  });

  const publicIds = dataPointGroupIds.length
    ? await getPublicIds(dataPointGroupIds)
    : [];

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

  console.log({
    userId,
    companyId,
    requestId: request.id,
    type: action,
    payload: {
      dataPointGroupIds: publicIds,
      lookupData: request.data,
    },
    correlationId: traceId,
  });

  await send(
    NewRequest.serialize({
      userId,
      companyId,
      requestId: request.id,
      type: action,
      payload: {
        dataPointGroupIds: publicIds.length ? publicIds : ['*'],
        lookupData: request.data,
      },
      correlationId: traceId,
    }),
  );
}
