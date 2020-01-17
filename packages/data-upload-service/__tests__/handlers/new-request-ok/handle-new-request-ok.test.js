import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleCosmosNewRequestOk from '../../../lib/handlers/cosmos-new-request-ok';
import * as requestsModel from '../../../lib/models/requests';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const insertOne = sinon
    .stub(requestsModel, 'insertOne')
    .returns(Promise.resolve());

  const body = jsf.generate(CosmosNewRequestOk.schema);

  await handleCosmosNewRequestOk({body}, {accept, reject}, {log});

  const insertOneCall = insertOne.getCall(0);
  t.deepEqual(
    {
      requestId: body.requestId,
      companyId: body.companyId,
      userId: body.userId,
      publicKey: body.publicKey,
    },
    insertOneCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleCosmosNewRequestOk(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
