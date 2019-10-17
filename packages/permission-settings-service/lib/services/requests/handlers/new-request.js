import {STATUSES} from '@datawallet/constants/cosmos';
import {createActivityRow} from '../../activity/models/activity';

export default async function handleNewRequest(message) {
  const {
    requestId,
    userId,
    payload: {dataPointGroupIds},
    type,
    txDetails,
  } = message.body;
  await createActivityRow({
    userId,
    payload: {
      dataPointGroupIds,
      type,
      requestId,
      status: STATUSES.PENDING,
    },
    txDetails,
  });
}
