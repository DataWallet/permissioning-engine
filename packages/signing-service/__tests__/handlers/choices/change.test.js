import test from 'ava';
import sinon from 'sinon';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';
import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleUserChoiceChange, {
  getCosmosMessage,
} from '../../../lib/handlers/user-choice-change';

test('opt in produces correct cosmos message', t => {
  const userId = 'userId';
  const choosableId = 'use-case-id';
  const choosableType = 'use-case';
  const sender = 'xxx';

  t.deepEqual(
    {
      type: 'permissions/ChangeUserChoice',
      value: {
        user: userId,
        choosableId,
        choosableType,
        optedIn: true,
      },
    },
    getCosmosMessage({
      userId,
      choosableId,
      choosableType,
      optIn: true,
    }),
  );
});

test('opt out produces correct cosmos message', t => {
  const userId = 'userId';
  const choosableId = 'use-case-id';
  const choosableType = 'use-case';
  const sender = 'xxx';

  t.deepEqual(
    {
      type: 'permissions/ChangeUserChoice',
      value: {
        user: userId,
        choosableId,
        choosableType,
        optedIn: false,
      },
    },
    getCosmosMessage({
      userId,
      choosableId,
      choosableType,
      optIn: false,
    }),
  );
});

test('handles a choice change', async t => {
  const choiceId = 'choice-id';
  const userId = 'xxx';
  const companyId = 'yyy';
  const correlationId = 'zzz';
  const choosableId = 'use-case-id';
  const choosableType = 'use-case';
  const useCaseName = 'use-case-name';
  const optIn = true;

  const wallet = {
    cosmosAddress: 'cosmosAddress',
  };
  const txHash = 'txHash';

  const sendSignedMessage = sinon.mock().returns(Promise.resolve(txHash));

  const expectedCosmosMessage = {
    type: 'permissions/ChangeUserChoice',
    value: {
      user: userId,
      choosableId,
      choosableType,
      optedIn: true,
    },
  };
  const expectedTxDetails = {
    hash: txHash,
    blockNumber: 5,
    msg: 'permissions/ChangeUserChoice',
    params: {
      user: userId,
      choosableId,
      choosableType,
      optedIn: true,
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
    choiceId,
    userId,
    companyId,
    choosableId,
    choosableType,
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
      choiceId,
      userId,
      companyId,
      correlationId,
      choosableId,
      choosableType,
      optIn,
      txDetails: expectedTxDetails,
    }),
    send.getCall(0).args[0],
  );
});
