import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import * as uploadJSONModule from '@datawallet/common/node/aws/upload-json';
import handlePublishedDraftSuccess from '../../../lib/bus-handlers/published-draft-success';
import * as companyModel from '../../../lib/models/company';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const company = {
    personalization: 'cross the nayshun',
  };

  const findById = sinon
    .stub(companyModel, 'findById')
    .returns(Promise.resolve(company));

  const uploadJSON = sinon
    .stub(uploadJSONModule, 'default')
    .returns(Promise.resolve());

  const body = jsf.generate(PublishedDraftSuccess.schema);

  await handlePublishedDraftSuccess({body}, {accept, reject}, {log});

  const findByIdCall = findById.getCall(0);
  t.is(body.companyId, findByIdCall.args[0]);

  t.is(company.personalization, uploadJSON.getCall(0).args[0].json);

  t.true(accept.called);
  t.false(reject.called);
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
