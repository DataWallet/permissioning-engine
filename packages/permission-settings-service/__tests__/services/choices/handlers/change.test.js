import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {USE_CASE_STATUSES} from '@datawallet/constants/cosmos';
import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleChoiceChange from '../../../../lib/services/choices/handlers/change';
import * as activityModel from '../../../../lib/services/activity/models/activity';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const createActivityRow = sinon
    .stub(activityModel, 'createActivityRow')
    .returns(Promise.resolve());

  const body = jsf.generate(CosmosUserChoiceChangeOk.schema);

  await handleChoiceChange({body}, {accept, reject}, {log});

  t.deepEqual(
    {
      userId: body.userId,
      payload: {
        useCase: body.useCaseName,
        useCaseId: body.useCaseId,
        status: body.optIn
          ? USE_CASE_STATUSES.OPT_IN
          : USE_CASE_STATUSES.OPT_OUT,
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

  await handleChoiceChange(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
