import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {PublishedDraftError} from '@datawallet/bus-stop/lib/messages/draft';
import handlePublishedDraftError from '../../../lib/bus-handlers/published-draft-error';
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

  const updateDraft = sinon
    .stub(DraftModalModule, 'updateDraft')
    .returns(Promise.resolve());

  const body = jsf.generate(PublishedDraftError.schema);
  body.draft.draftId = String(getRandomInt(0, Number.MAX_SAFE_INTEGER));
  await t.notThrowsAsync(() =>
    handlePublishedDraftError({body}, {accept, reject}, {log}),
  );

  t.false(reject.called);
  t.true(accept.called);
  t.truthy(updateDraft.getCall(0).args[0]);
  const {id, error, restoredAt} = updateDraft.getCall(0).args[0];
  t.is(body.draft.draftId, id);
  t.true(typeof error === 'string');
  t.true(restoredAt instanceof Date);
});

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handlePublishedDraftError(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
