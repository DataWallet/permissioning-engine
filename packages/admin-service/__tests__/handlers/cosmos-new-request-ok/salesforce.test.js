import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import * as thirdPartyIntegrationsModel from '../../../lib/models/third-party-integrations';
import * as salesforce from '../../../lib/providers/salesforce';
import {ACTIONS} from '@datawallet/constants/cosmos';
import * as UserActivity from '../../../lib/models/user-activity';
import * as WaitingActions from '../../../lib/models/waiting-actions';
import * as DataPointGroups from '../../../lib/models/data-point-groups';
import * as Company from '../../../lib/models/company';

test('salesforce', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const body = jsf.generate(CosmosNewRequestOk.schema);
  if (body.type === ACTIONS.DO_NOT_SELL) {
    body.type = 'download'; // salesforce doesn't support DO_NOT_SELL requests yet
  }

  const dueDate = new Date();
  sinon.stub(UserActivity, 'createRequest').resolves({
    dueDate,
  });
  sinon
    .stub(DataPointGroups, 'getAll')
    .resolves(body.payload.dataPointGroupIds.map(id => ({id})));
  sinon.stub(WaitingActions, 'getWaitingActions').resolves([]);
  sinon.stub(WaitingActions, 'createWaitingAction').resolves(null);
  sinon.stub(WaitingActions, 'deleteWaitingActions').resolves(null);

  const integration = {
    action: body.type,
    serviceName: 'salesforce',
  };
  sinon
    .stub(Company, 'findById')
    .resolves({createdAt: new Date(), integrationsActive: true});
  const getAllByCompanyId = sinon
    .stub(thirdPartyIntegrationsModel, 'getAllByCompanyId')
    .returns(Promise.resolve([integration]));
  const openTaskMock = sinon.mock();
  sinon.stub(salesforce, 'getActionHandlers').returns({
    [ACTIONS.DELETE]: openTaskMock,
    [ACTIONS.LOOKUP]: openTaskMock,
    [ACTIONS.DOWNLOAD]: openTaskMock,
  });

  const handleCosmosNewRequestOk = require('../../../lib/bus-handlers/cosmos-new-request-ok')
    .default;
  await handleCosmosNewRequestOk({body}, {accept, reject}, {log});

  const getAllByCompanyIdCall = getAllByCompanyId.getCall(0);
  t.is(body.companyId, getAllByCompanyIdCall.args[0]);

  const openTaskCall = openTaskMock.getCall(0);
  t.deepEqual(
    {
      action: body.type,
      companyId: body.companyId,
      correlationId: undefined,
      dataPoints: body.payload.dataPointGroupIds.map(id => ({id})),
      lookupData: body.payload.lookupData,
      email: body.payload.email,
      requestId: body.requestId,
      userId: body.userId,
      origin: body.origin,
      dueDate,
    },
    openTaskCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});
