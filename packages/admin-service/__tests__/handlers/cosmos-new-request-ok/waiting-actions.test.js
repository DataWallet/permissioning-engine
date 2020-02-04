import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import * as thirdPartyIntegrationsModel from '../../../lib/models/third-party-integrations';
import * as webhooks from '../../../lib/providers/webhooks';
import {ACTIONS} from '@datawallet/constants/cosmos';
import * as UserActivity from '../../../lib/models/user-activity';
import * as DataPointGroups from '../../../lib/models/data-point-groups';
import * as WaitingActions from '../../../lib/models/waiting-actions';

test('when no integration exists requests are stored', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const body = jsf.generate(CosmosNewRequestOk.schema);

  const dueDate = new Date();
  sinon.stub(UserActivity, 'createRequest').resolves({
    dueDate,
  });
  sinon
    .stub(DataPointGroups, 'getAll')
    .resolves(body.payload.dataPointGroupIds.map(id => ({id})));
  const getAllByCompanyId = sinon
    .stub(thirdPartyIntegrationsModel, 'getAllByCompanyId')
    .returns(Promise.resolve([]));
  const createWaitingAction = sinon
    .stub(WaitingActions, 'createWaitingAction')
    .resolves();

  const handleCosmosNewRequestOk = require('../../../lib/bus-handlers/cosmos-new-request-ok')
    .default;
  await handleCosmosNewRequestOk({body}, {accept, reject}, {log});

  const getAllByCompanyIdCall = getAllByCompanyId.getCall(0);
  t.is(body.companyId, getAllByCompanyIdCall.args[0]);

  const createWaitingActionCall = createWaitingAction.getCall(0);
  t.deepEqual(
    {
      action: body.type,
      companyId: body.companyId,
      userId: body.userId,
      correlationId: undefined,
      payload: {
        action: body.type,
        companyId: body.companyId,
        userId: body.userId,
        correlationId: undefined,
        dataPoints: body.payload.dataPointGroupIds.map(id => ({id})),
        lookupData: body.payload.lookupData,
        email: body.payload.email,
        requestId: body.requestId,
        dueDate,
      },
    },
    createWaitingActionCall.args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});

test.skip('when an integration is added and waiting actions exist they are run', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const body = jsf.generate(CosmosNewRequestOk.schema);

  const companyId = 'companyId';
  sinon.stub(WaitingActions, 'getWaitingActions').resolves([
    {
      companyId,
      userId: 'user1',
      action: body.type,
      payload: 'xxx',
    },
    {
      companyId,
      userId: 'user2',
      action: body.type,
      payload: 'yyy',
    },
  ]);
  const integration = {
    action: body.type,
    serviceName: 'webhooks',
  };
  const getAllByCompanyId = sinon
    .stub(thirdPartyIntegrationsModel, 'getAllByCompanyId')
    .resolves([integration]);
  const openTaskMock = sinon.mock();
  sinon.stub(webhooks, 'getActionHandlers').returns({
    [ACTIONS.DELETE]: openTaskMock,
    [ACTIONS.LOOKUP]: openTaskMock,
    [ACTIONS.DOWNLOAD]: openTaskMock,
    [ACTIONS.PERMISSIONS]: openTaskMock,
    [ACTIONS.DO_NOT_SELL]: openTaskMock,
  });

  const handleCosmosNewRequestOk = require('../../../lib/bus-handlers/cosmos-new-request-ok')
    .default;
  await handleCosmosNewRequestOk({body}, {accept, reject}, {log});

  const getAllByCompanyIdCall = getAllByCompanyId.getCall(0);
  t.is(body.companyId, getAllByCompanyIdCall.args[0]);

  t.is(2, openTaskMock.getCalls().length);
  t.deepEqual('xxx', openTaskMock.getCall(0).args[0]);
  t.deepEqual('yyy', openTaskMock.getCall(1).args[0]);

  t.true(accept.called);
  t.false(reject.called);
});
