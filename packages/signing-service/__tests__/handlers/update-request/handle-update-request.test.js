import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {UpdateRequestStatus} from '@datawallet/bus-stop/lib/messages/request';
import * as bus from '@datawallet/bus-stop';
import handleUpdateRequest from '../../../lib/handlers/update-request';
import * as sendSignedMessageModule from '../../../lib/services/cosmos/send-signed-message';
import * as cosmosFetchModule from '../../../lib/services/cosmos/cosmos-fetch';
import * as clusterModel from '../../../lib/models/cluster';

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
  const wallet = sendSignedMessageModule.adminData;
  const cluster = {cosmosRestUrl: 'cosmosRestUrl'};
  const log = {error: t.log};

  const getCluster = sinon
    .stub(clusterModel, 'getOne')
    .returns(Promise.resolve(cluster));

  const request = jsf.generate(UpdateRequestStatus.schema);

  await handleUpdateRequest({body: request}, {accept, reject}, {log});

  const getClusterCall = getCluster.getCall(0);
  t.is(request.companyId, getClusterCall.args[0]);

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

  await handleUpdateRequest(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
