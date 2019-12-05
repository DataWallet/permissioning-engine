import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import handleChoiceChange from '../../../../lib/services/choices/handlers/change';
import * as choicesModel from '../../../../lib/services/choices/models/choice';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const updateTxDetails = sinon
    .stub(choicesModel, 'updateTxDetails')
    .returns(Promise.resolve());

  const body = jsf.generate(CosmosUserChoiceChangeOk.schema);

  await handleChoiceChange({body}, {accept, reject}, {log});

  t.deepEqual(
    {
      choiceId: body.choiceId,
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

  await handleChoiceChange(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
