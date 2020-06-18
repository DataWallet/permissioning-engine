import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import * as uploadJSONModule from '@datawallet/common/node/aws/upload-json';
import handlePublishedDraftSuccess from '../../../lib/bus-handlers/published-draft-success';
import * as DraftModalModule from '../../../lib/models/draft';

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const uploadJSON = sinon
    .stub(uploadJSONModule, 'default')
    .returns(Promise.resolve());

  const updateDraft = sinon
    .stub(DraftModalModule, 'updateDraft')
    .returns(Promise.resolve());

  const body = jsf.generate(PublishedDraftSuccess.schema);
  body.draft.draftId = String(getRandomInt(0, Number.MAX_SAFE_INTEGER));
  await t.notThrowsAsync(() =>
    handlePublishedDraftSuccess({body}, {accept, reject}, {log}),
  );

  t.false(reject.called);
  t.true(accept.called);
  // t.is(body.draft.personalization, uploadJSON.getCall(0).args[0].json);
  // t.is(body.draft.settings, uploadJSON.getCall(1).args[0].json);

  t.truthy(updateDraft.getCall(0).args[0]);
  const {id, error, txDetails, restoredAt} = updateDraft.getCall(0).args[0];
  t.is(body.draft.draftId, id);
  t.is(error, null);
  t.truthy(txDetails && txDetails.hash);
  t.true(restoredAt instanceof Date);
});

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handlePublishedDraftSuccess(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
