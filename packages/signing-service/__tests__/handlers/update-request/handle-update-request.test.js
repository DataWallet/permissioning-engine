import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {UpdateRequestStatus} from '@datawallet/bus-stop/lib/messages/request';
import handleUpdateRequest from '../../../lib/handlers/update-request';
import * as sendSignedMessageModule from '../../../lib/services/cosmos/send-signed-message';

test('valid message', async t => {
  const txHash = 'txHash';
  const sendSignedMessage = sinon.mock().returns(Promise.resolve(txHash));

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
  const cosmosFetch = sinon.mock().returns(Promise.resolve(txData));

  const send = sinon.stub().returns(Promise.resolve());
  const accept = sinon.stub();
  const reject = sinon.stub();
  const wallet = sendSignedMessageModule.adminData;
  const log = {error: t.log};

  const request = jsf.generate(UpdateRequestStatus.schema);

  await handleUpdateRequest(
    {body: request},
    {accept, reject},
    {log, sendSignedMessage, cosmosFetch, send},
  );

  const expectedCosmosMessage = {
    type: 'permissions/UpdateUserDataPointGroupRequest',
    value: {
      error: request.error,
      dataPointGroupRequestId: request.requestId,
      sender: wallet.cosmosAddress,
      status: request.status,
      user: request.userId,
    },
  };
  const sendSignedMessageCall = sendSignedMessage.getCall(0);
  t.true(sendSignedMessage.called);
  t.deepEqual(expectedCosmosMessage, sendSignedMessageCall.args[0]);
  t.deepEqual(wallet, sendSignedMessageCall.args[1]);

  const cosmosFetchCall = cosmosFetch.getCall(0);
  t.true(cosmosFetch.called);
  t.is(`txs/${txHash}`, cosmosFetchCall.args[0]);

  t.true(send.called);

  t.true(accept.called);
  t.false(reject.called);
});

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleUpdateRequest(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
