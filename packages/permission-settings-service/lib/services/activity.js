import {getRequests} from './requests/models/request';
import {
  getUseCaseChoicesByUserId,
  getBusinessCategoryChoicesByUserId,
} from './choices/models/choice';

// eslint-disable-next-line import/prefer-default-export
export async function getUserActivity({userId}) {
  const [
    requests,
    useCaseChoices,
    businessCategoryChoices,
  ] = await Promise.all([
    getRequests({userId}),
    getUseCaseChoicesByUserId({userId}),
    getBusinessCategoryChoicesByUserId({userId}),
  ]);

  return []
    .concat(
      requests.map(x => ({
        ...x,
        date: x.requestedTs,
      })),
      useCaseChoices.concat(businessCategoryChoices).map(x => ({
        ...x,
        name: x.useCaseName || x.businessCategoryName,
        date: x.createdAt,
        status: x.isOptedIn ? 'resumed' : 'paused',
      })),
    )
    .sort((a, b) => {
      return a.date - b.date;
    });
}
