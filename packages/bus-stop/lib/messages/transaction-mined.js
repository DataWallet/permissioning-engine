import {TRANSACTION_STATUS} from '@datawallet/constants/cosmos';
import TOPICS from '../topics';

/**
 * @typedef {import('@datawallet/constants/cosmos').TransactionStatus} TransactionStatus
 * @typedef {{ threadId: string, transactionHash: string, status: TransactionStatus }} Body
 *
 * @param {{ threadId: string, transactionHash: string, status: TransactionStatus }} param0
 *
 * @returns {{ topic: TRANSACTION_MINED, body: Body}}
 */
export default function newTransactionMined({
  threadId,
  transactionHash,
  status,
}) {
  if (!Object.values(TRANSACTION_STATUS).includes(status)) {
    throw new Error(`Invalid status ${status}`);
  }
  return {
    topic: TOPICS.TRANSACTION_MINED,
    body: {
      threadId,
      transactionHash,
      status,
    },
  };
}
