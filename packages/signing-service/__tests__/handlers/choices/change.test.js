import test from 'ava';
import sinon from 'sinon';
import * as bus from '@datawallet/bus-stop';
import {newUserChoiceChange} from '@datawallet/bus-stop/lib/messages/usecase';
import {newCosmosUserChoiceChangeOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import * as cosmosService from '../../../lib/services/cosmos/send-signed-message';
import * as cosmosFetch from '../../../lib/services/cosmos/cosmos-fetch';
import handleUserChoiceChange, {
  getCosmosMessage,
} from '../../../lib/handlers/user-choice-change';

test('opt in produces correct cosmos message', t => {
  const userId = 'userId',
    useCaseId = 'useCaseId',
    sender = 'xxx';

  t.deepEqual(
    {
      type: 'permissions/OptInToUseCase',
      value: {
        user: userId,
        useCaseId,
        sender,
      },
    },
    getCosmosMessage({
      userId,
      useCaseId,
      optIn: true,
      sender,
    }),
  );
});

test('opt out produces correct cosmos message', t => {
  const userId = 'userId',
    useCaseId = 'useCaseId',
    sender = 'xxx';

  t.deepEqual(
    {
      type: 'permissions/OptOutFromUseCase',
      value: {
        user: userId,
        useCaseId,
        sender,
      },
    },
    getCosmosMessage({
      userId,
      useCaseId,
      optIn: false,
      sender,
    }),
  );
});

test('handles a choice change', async t => {
  const userId = 'xxx',
    companyId = 'yyy',
    correlationId = 'zzz',
    useCaseId = 'kkk',
    optIn = true;

  const wallet = {
    cosmosAddress: 'cosmosAddress',
  };
  const cluster = {
    cosmosRestUrl: 'cosmosRestUrl',
  };
  const txHash = 'txHash';

  const sendSignedMessage = sinon
    .stub(cosmosService, 'sendSignedMessage')
    .returns(Promise.resolve(txHash));

  const expectedCosmosMessage = {
    type: 'permissions/OptInToUseCase',
    value: {
      user: userId,
      useCaseId,
      sender: wallet.cosmosAddress,
    },
  };
  const expectedTxDetails = {
    hash: txHash,
    blockNumber: 5,
    msg: 'permissions/OptInToUseCase',
    params: {
      user: userId,
      useCaseId,
      sender: wallet.cosmosAddress,
    },
  };

  const cosmosFetchMock = sinon.stub(cosmosFetch, 'default').returns({
    height: 5,
    tx: {
      value: {
        msg: [expectedCosmosMessage],
      },
    },
  });
  const busSend = sinon.stub(bus, 'send').returns(Promise.resolve());

  const message = newUserChoiceChange({
    userId,
    companyId,
    useCaseId,
    correlationId,
    optIn,
  });
  await handleUserChoiceChange(message, {wallet, cluster});

  t.true(sendSignedMessage.called);
  t.deepEqual(expectedCosmosMessage, sendSignedMessage.getCall(0).args[0]);

  t.true(busSend.called);
  t.deepEqual(
    newCosmosUserChoiceChangeOK({
      userId,
      companyId,
      correlationId,
      useCaseId,
      optIn,
      txDetails: expectedTxDetails,
    }),
    busSend.getCall(0).args[0],
  );
});
