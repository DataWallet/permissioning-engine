import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {NewCompany} from '@datawallet/bus-stop/lib/messages/company';
import handleNewCompany from '../../../lib/handlers/new-company';
import * as clusterModel from '../../../lib/models/cluster';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const createCluster = sinon
    .stub(clusterModel, 'createCluster')
    .returns(Promise.resolve());

  const body = jsf.generate(NewCompany.schema);

  await handleNewCompany({body}, {accept, reject}, {log});

  const createClusterCall = createCluster.getCall(0);
  t.deepEqual(
    {
      companyId: body.id,
      cosmosRestUrl: body.cosmosRestUrl,
    },
    createClusterCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleNewCompany(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
