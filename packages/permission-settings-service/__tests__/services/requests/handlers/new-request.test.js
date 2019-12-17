import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleNewRequest from '../../../../lib/services/requests/handlers/new-request';
import * as requestsModel from '../../../../lib/services/requests/models/request';
import * as userModel from '../../../../lib/services/user/models/user';
import * as dpgModel from '../../../../lib/services/use-cases/models/data-point-group';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const createRequest = sinon.stub(requestsModel, 'createRequest').resolves();
  const getRequest = sinon.stub(requestsModel, 'getRequest').resolves();
  const getDataPointGroups = sinon
    .stub(dpgModel, 'getDataPointGroups')
    .resolves([]);
  const createIfNotExists = sinon
    .stub(userModel, 'createIfNotExists')
    .resolves();

  const body = jsf.generate(CosmosNewRequestOk.schema);
  body.requestId = '00000000-0000-0000-0000-000000000000';
  body.companyId = '00000000-0000-0000-0000-000000000001';
  body.userId = '00000000-0000-0000-0000-000000000002';
  await handleNewRequest({body}, {accept, reject}, {log});

  t.deepEqual(
    {
      action: body.type,
      dataPointGroupIds: [],
      requestId: body.requestId,
      status: 'pending',
      txDetails: {},
      userId: body.userId,
    },
    createRequest.getCall(0).args[0],
  );

  t.deepEqual(
    {
      userId: body.userId,
    },
    createIfNotExists.getCall(0).args[0],
  );

  t.deepEqual(body.requestId, getRequest.getCall(0).args[0]);

  t.deepEqual(
    {
      companyId: body.companyId,
    },
    getDataPointGroups.getCall(0).args[0],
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
