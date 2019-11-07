import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import * as bus from '@datawallet/bus-stop';
import handleNewRequest from '../../../lib/handlers/new-request';
import * as sendSignedMessageModule from '../../../lib/services/cosmos/send-signed-message';
import * as cosmosFetchModule from '../../../lib/services/cosmos/cosmos-fetch';

test('valid message', async t => {
  const txHash = 'txHash';
  const sendSignedMessage = sinon
    .stub(sendSignedMessageModule, 'sendSignedMessage')
    .returns(Promise.resolve(txHash));

  const txData = {
    height: 0,
    tx: {
      value: {
        msg: [
          {
            type: 'type',
            value: 'value',
          },
        ],
      },
    },
  };
  const cosmosFetch = sinon
    .stub(cosmosFetchModule, 'default')
    .returns(Promise.resolve(txData));

  const send = sinon.stub(bus, 'send').returns(Promise.resolve());

  const accept = sinon.stub();
  const reject = sinon.stub();
  const wallet = {cosmosAddress: 'sender'};
  const cluster = {cosmosRestUrl: 'cosmosRestUrl'};
  const log = {error: t.log};

  const request = jsf.generate(NewRequest.schema);

  await handleNewRequest(
    {body: request},
    {accept, reject},
    {wallet, cluster, log},
  );

  const expectedCosmosMessage = {
    type: 'permissions/AddDataPointGroupRequestToUser',
    value: {
      action: request.type,
      dataPointGroupIds: request.payload.dataPointGroupIds,
      dataPointGroupRequestId: request.requestId,
      sender: wallet.cosmosAddress,
      user: request.userId,
    },
  };
  const sendSignedMessageCall = sendSignedMessage.getCall(0);
  t.true(sendSignedMessage.called);
  t.deepEqual(expectedCosmosMessage, sendSignedMessageCall.args[0]);
  t.is(cluster.cosmosRestUrl, sendSignedMessageCall.args[1]);
  t.deepEqual(wallet, sendSignedMessageCall.args[2]);

  const cosmosFetchCall = cosmosFetch.getCall(0);
  t.true(cosmosFetch.called);
  t.is(cluster.cosmosRestUrl, cosmosFetchCall.args[0]);
  t.is(`txs/${txHash}`, cosmosFetchCall.args[1]);

  t.true(send.called);

  t.true(accept.called);
  t.false(reject.called);
});

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleNewRequest(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
