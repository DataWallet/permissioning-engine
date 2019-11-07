import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleUpdateRequest from '../../../../../lib/services/requests/handlers/update-request';
import * as activityModel from '../../../../../lib/services/activity/models/activity';
import * as requestsModel from '../../../../../lib/services/requests/models/request';

test('create new request', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const getRequest = sinon
    .stub(requestsModel, 'getRequest')
    .returns(Promise.resolve());
  const updateRequest = sinon
    .stub(requestsModel, 'updateRequest')
    .returns(Promise.resolve());

  const request = {
    dataPointGroupIds: 'dataPointGroupIds',
    action: 'action',
  };
  const createRequest = sinon
    .stub(requestsModel, 'createRequest')
    .returns(Promise.resolve(request));

  const createActivityRow = sinon
    .stub(activityModel, 'createActivityRow')
    .returns(Promise.resolve());

  const body = jsf.generate(CosmosUpdateRequestStatusOK.schema);

  await handleUpdateRequest({body}, {accept, reject}, {log});

  t.is(body.requestId, getRequest.getCall(0).args[0]);

  t.deepEqual(
    {
      action: ACTIONS.LOOKUP,
      dataPointGroupIds: ['*'],
      downloadURL: body.downloadURL,
      error: body.error,
      status: body.status,
      userId: body.userId,
    },
    createRequest.getCall(0).args[0],
  );

  t.false(updateRequest.called);

  t.deepEqual(
    {
      userId: body.userId,
      payload: {
        dataPointGroupIds: request.dataPointGroupIds,
        requestId: body.requestId,
        status: body.status,
        type: request.action,
      },
      txDetails: body.txDetails,
    },
    createActivityRow.getCall(0).args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});
