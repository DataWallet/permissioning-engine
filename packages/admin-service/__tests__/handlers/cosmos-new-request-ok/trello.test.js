import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import * as thirdPartyIntegrationsModel from '../../../lib/models/third-party-integrations';
import handleCosmosNewRequestOk from '../../../lib/bus-handlers/cosmos-new-request-ok';

test('trello', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const body = jsf.generate(CosmosNewRequestOk.schema);

  const integration = {
    action: body.type,
    serviceName: 'trello',
  };

  const getAllByCompanyId = sinon
    .stub(thirdPartyIntegrationsModel, 'getAllByCompanyId')
    .returns(Promise.resolve([integration]));

  const openTicket = sinon.stub().returns(Promise.resolve());

  await handleCosmosNewRequestOk(
    {body},
    {accept, reject},
    {log},
    {trello: openTicket},
  );

  const getAllByCompanyIdCall = getAllByCompanyId.getCall(0);
  t.is(body.companyId, getAllByCompanyIdCall.args[0]);

  const openTicketCall = openTicket.getCall(0);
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
    openTicketCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});
