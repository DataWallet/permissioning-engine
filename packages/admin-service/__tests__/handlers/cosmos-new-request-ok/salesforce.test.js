import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import * as thirdPartyIntegrationsModel from '../../../lib/models/third-party-integrations';
import handleCosmosNewRequestOk from '../../../lib/bus-handlers/cosmos-new-request-ok';

test('salesforce', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const integration = {
    serviceName: 'salesforce',
  };
  const getAllByCompanyId = sinon
    .stub(thirdPartyIntegrationsModel, 'getAllByCompanyId')
    .returns(Promise.resolve([integration]));

  const openTask = sinon.stub().returns(Promise.resolve());

  const body = jsf.generate(CosmosNewRequestOk.schema);

  await handleCosmosNewRequestOk(
    {body},
    {accept, reject},
    {log},
    {salesforce: openTask},
  );

  const getAllByCompanyIdCall = getAllByCompanyId.getCall(0);
  t.is(body.companyId, getAllByCompanyIdCall.args[0]);

  const openTaskCall = openTask.getCall(0);
  t.deepEqual(
    {
      action: body.type,
      companyId: body.companyId,
      correlationId: undefined,
      dataPoints: body.payload.dataPointGroupIds,
      lookupData: body.payload.lookupData,
      requestId: body.requestId,
      userId: body.userId,
    },
    openTaskCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});
