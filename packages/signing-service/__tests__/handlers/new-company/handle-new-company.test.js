import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {NewCompany} from '@datawallet/bus-stop/lib/messages/company';
import handleNewCompany from '../../../lib/handlers/new-company';
import * as clusterModel from '../../../lib/models/cluster';

test.beforeEach(() => {
  sinon.restore();
});

test.serial('handles cosmosRestUrl', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const createCluster = sinon
    .stub(clusterModel, 'createCluster')
    .returns(Promise.resolve());

  const body = {
    id: 'xxx',
    cosmosRestUrl: 'http://localhost:1317',
  };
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

test.serial('assigns a default cosmosRestUrl', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const createCluster = sinon
    .stub(clusterModel, 'createCluster')
    .returns(Promise.resolve());

  sinon.stub(clusterModel, 'getAll').resolves([
    {
      companyId: 'xxx',
      cosmosRestUrl: 'http://localhost:1317',
    },
  ]);

  const body = {
    id: 'xxx',
  };
  await handleNewCompany({body}, {accept, reject}, {log});

  const createClusterCall = createCluster.getCall(0);
  t.deepEqual(
    {
      companyId: body.id,
      cosmosRestUrl: 'http://localhost:1317',
    },
    createClusterCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});

test.serial('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleNewCompany(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
