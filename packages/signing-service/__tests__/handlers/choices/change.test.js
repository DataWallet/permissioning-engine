import test from 'ava';
import sinon from 'sinon';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';
import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleUserChoiceChange, {
  getCosmosMessage,
} from '../../../lib/handlers/user-choice-change';

test('opt in produces correct cosmos message', t => {
  const userId = 'userId';
  const useCaseId = 'useCaseId';
  const sender = 'xxx';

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
  const userId = 'userId';
  const useCaseId = 'useCaseId';
  const sender = 'xxx';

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
  const userId = 'xxx';
  const companyId = 'yyy';
  const correlationId = 'zzz';
  const useCaseId = 'kkk';
  const useCaseName = 'use-case-name';
  const optIn = true;

  const wallet = {
    cosmosAddress: 'cosmosAddress',
  };
  const txHash = 'txHash';

  const sendSignedMessage = sinon.mock().returns(Promise.resolve(txHash));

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

  const cosmosFetch = sinon.stub();
  cosmosFetch.onCall(0).returns({
    height: 5,
    tx: {
      value: {
        msg: [expectedCosmosMessage],
      },
    },
  });
  cosmosFetch.onCall(1).returns({useCase: {name: useCaseName}});

  const send = sinon.stub().returns(Promise.resolve());
  const accept = sinon.spy();
  const reject = sinon.spy();

  const message = UserChoiceChange.serialize({
    userId,
    companyId,
    useCaseId,
    correlationId,
    optIn,
  });
  await handleUserChoiceChange(
    message,
    {accept, reject},
    {wallet, sendSignedMessage, cosmosFetch, send},
  );

  t.true(sendSignedMessage.called);
  t.deepEqual(expectedCosmosMessage, sendSignedMessage.getCall(0).args[0]);

  t.true(accept.called);
  t.true(send.called);
  t.deepEqual(
    CosmosUserChoiceChangeOk.serialize({
      userId,
      companyId,
      correlationId,
      useCaseId,
      useCaseName,
      optIn,
      txDetails: expectedTxDetails,
    }),
    send.getCall(0).args[0],
  );
});
