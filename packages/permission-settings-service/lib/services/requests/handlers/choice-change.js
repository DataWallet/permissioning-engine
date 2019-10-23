import {USE_CASE_STATUSES} from '@datawallet/constants/cosmos';
import {createActivityRow} from '../../activity/models/activity';

export default async function handleChoiceChange(message) {
  const {userId, useCaseId, useCaseName, optIn, txDetails} = message.body;
  await createActivityRow({
    userId,
    payload: {
      useCaseId,
      useCase: useCaseName,
      status: optIn ? USE_CASE_STATUSES.OPT_IN : USE_CASE_STATUSES.OPT_OUT,
    },
    txDetails,
  });
}
