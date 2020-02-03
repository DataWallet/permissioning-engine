import {send} from '@datawallet/bus-stop';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';
import {
  createManyUseCase,
  createManyBusinessCategorySale,
} from '../models/choice';

export async function userChoiceUseCase({
  traceId,
  optIn,
  userId,
  companyId,
  email,
  useCases,
}) {
  const choices = await createManyUseCase({
    userId,
    companyId,
    useCases,
    isOptedIn: optIn,
  });
  await Promise.all(
    choices.map(choice =>
      send(
        UserChoiceChange.serialize({
          companyId: choice.companyId,
          optIn: choice.isOptedIn,
          choosableId: choice.choosableId,
          choosableType: 'use-case',
          userId: choice.userId,
          email,
          choiceId: choice.id,
          correlationId: traceId,
        }),
      ),
    ),
  );
}

export async function userChoiceDpgSale({
  traceId,
  optIn,
  userId,
  companyId,
  email,
  businessCategories,
}) {
  const choices = await createManyBusinessCategorySale({
    userId,
    companyId,
    businessCategories,
    isOptedIn: optIn,
  });
  await Promise.all(
    choices.map(choice =>
      send(
        UserChoiceChange.serialize({
          companyId: choice.companyId,
          optIn: choice.isOptedIn,
          choosableId: choice.choosableId,
          choosableType: 'business-category-sale',
          userId: choice.userId,
          email,
          choiceId: choice.id,
          correlationId: traceId,
        }),
      ),
    ),
  );
}
