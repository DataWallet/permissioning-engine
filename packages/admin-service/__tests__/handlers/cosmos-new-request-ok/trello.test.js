import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import * as thirdPartyIntegrationsModel from '../../../lib/models/third-party-integrations';
import * as trello from '../../../lib/providers/trello';
import {ACTIONS} from '@datawallet/constants/cosmos';
import * as UserActivity from '../../../lib/models/user-activity';
import * as WaitingActions from '../../../lib/models/waiting-actions';
import * as DataPointGroups from '../../../lib/models/data-point-groups';
import * as Company from '../../../lib/models/company';

test('trello', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const body = jsf.generate(CosmosNewRequestOk.schema);

  const dueDate = new Date();
  sinon.stub(UserActivity, 'createRequest').resolves({dueDate});
  sinon
    .stub(DataPointGroups, 'getAll')
    .resolves(body.payload.dataPointGroupIds.map(id => ({id})));
  sinon.stub(WaitingActions, 'getWaitingActions').resolves([]);
  sinon.stub(WaitingActions, 'createWaitingAction').resolves(null);
  sinon.stub(WaitingActions, 'deleteWaitingActions').resolves(null);

  const integration = {
    action: body.type,
    serviceName: 'trello',
  };

  const getAllByCompanyId = sinon
    .stub(thirdPartyIntegrationsModel, 'getAllByCompanyId')
    .returns(Promise.resolve([integration]));
  sinon
    .stub(Company, 'findById')
    .resolves({createdAt: new Date(), integrationsActive: true});

  const openTicketMock = sinon.mock();
  sinon.stub(trello, 'getActionHandlers').returns({
    [ACTIONS.DELETE]: openTicketMock,
    [ACTIONS.LOOKUP]: openTicketMock,
    [ACTIONS.DOWNLOAD]: openTicketMock,
    [ACTIONS.DO_NOT_SELL]: openTicketMock,
    [ACTIONS.RECTIFY]: openTicketMock,
  });

  const handleCosmosNewRequestOk = require('../../../lib/bus-handlers/cosmos-new-request-ok')
    .default;
  await handleCosmosNewRequestOk({body}, {accept, reject}, {log});

  const getAllByCompanyIdCall = getAllByCompanyId.getCall(0);
  t.is(body.companyId, getAllByCompanyIdCall.args[0]);

  const openTicketCall = openTicketMock.getCall(0);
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
    openTicketCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});
