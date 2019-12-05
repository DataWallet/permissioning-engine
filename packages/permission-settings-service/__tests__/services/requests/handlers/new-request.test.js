import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleNewRequest from '../../../../lib/services/requests/handlers/new-request';
import * as requestsModel from '../../../../lib/services/requests/models/request';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const updateTxDetails = sinon
    .stub(requestsModel, 'updateTxDetails')
    .returns(Promise.resolve());

  const body = jsf.generate(CosmosNewRequestOk.schema);

  await handleNewRequest({body}, {accept, reject}, {log});

  t.deepEqual(
    {
      requestId: body.requestId,
      txDetails: body.txDetails,
    },
    updateTxDetails.getCall(0).args[0],
  );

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
