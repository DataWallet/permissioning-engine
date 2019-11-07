import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {STATUSES} from '@datawallet/constants/cosmos';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleNewRequest from '../../../../lib/services/requests/handlers/new-request';
import * as activityModel from '../../../../lib/services/activity/models/activity';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const createActivityRow = sinon
    .stub(activityModel, 'createActivityRow')
    .returns(Promise.resolve());

  const body = jsf.generate(CosmosNewRequestOk.schema);

  await handleNewRequest({body}, {accept, reject}, {log});

  t.deepEqual(
    {
      userId: body.userId,
      payload: {
        dataPointGroupIds: body.payload.dataPointGroupIds,
        requestId: body.requestId,
        status: STATUSES.PENDING,
        type: body.type,
      },
      txDetails: body.txDetails,
    },
    createActivityRow.getCall(0).args[0],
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
