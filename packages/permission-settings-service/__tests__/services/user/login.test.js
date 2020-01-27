import test from 'ava';
import sinon from 'sinon';
import * as busStop from '@datawallet/bus-stop';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import * as useCaseModel from '../../../lib/services/use-cases/models/use-case';
import * as userModel from '../../../lib/services/user/models/user';
import * as choiceModel from '../../../lib/services/choices/models/choice';
import {handleUserLogin} from '../../../lib/services/user/routes';

const fakeUser = {
  id: 'x',
  createdAt: Date.now(),
};
const userId = 'userId';
const companyId = 'companyId';
const email = 'email';
const traceId = '00000000-0000-0000-0000-000000000000';

test.serial(
  'user is assigned default choices when they dont have any',
  async t => {
    sinon
      .stub(userModel, 'createIfNotExists')
      .callsFake(() => Promise.resolve(fakeUser));
    sinon.stub(useCaseModel, 'getAllByUserId').callsFake(() =>
      Promise.resolve([
        {
          id: 'use-case-1',
          isOptedIn: null,
          defaultSetting: true,
        },
        {
          id: 'use-case-2',
          isOptedIn: null,
          defaultSetting: false,
        },
      ]),
    );
    const createManyUseCaseStub = sinon
      .stub(choiceModel, 'createManyUseCase')
      .resolves([
        {
          id: 'choice-1',
          isOptedIn: true,
          choosableId: 'use-case-1',
        },
        {
          id: 'choice-2',
          isOptedIn: false,
          choosableId: 'use-case-2',
        },
      ]);
    const sendStub = sinon.stub(busStop, 'send').resolves();

    await handleUserLogin({user: {userId, companyId, email}, traceId});

    t.is(2, sendStub.getCalls().length);
    t.is('use-case-1', sendStub.getCall(0).args[0].body.choosableId);
    t.is(true, sendStub.getCall(0).args[0].body.optIn);
    t.is('use-case-2', sendStub.getCall(1).args[0].body.choosableId);
    t.is(false, sendStub.getCall(1).args[0].body.optIn);

    t.is(1, createManyUseCaseStub.getCalls().length);
    t.is(undefined, createManyUseCaseStub.getCall(0).args[0].isOptedIn);
    t.is('use-case-1', createManyUseCaseStub.getCall(0).args[0].useCases[0].id);
    t.is(true, createManyUseCaseStub.getCall(0).args[0].useCases[0].isOptedIn);
    t.is('use-case-2', createManyUseCaseStub.getCall(0).args[0].useCases[1].id);
    t.is(false, createManyUseCaseStub.getCall(0).args[0].useCases[1].isOptedIn);

    sinon.restore();
  },
);

test.serial(
  'user is assigned default choices when they dont have all choices',
  async t => {
    sinon
      .stub(userModel, 'createIfNotExists')
      .callsFake(() => Promise.resolve(fakeUser));
    sinon.stub(useCaseModel, 'getAllByUserId').callsFake(() =>
      Promise.resolve([
        {
          id: 'use-case-2',
          isOptedIn: null,
          defaultSetting: false,
        },
      ]),
    );
    const createManyUseCaseStub = sinon
      .stub(choiceModel, 'createManyUseCase')
      .resolves([
        {
          id: 'choice-2',
          isOptedIn: null,
          choosableId: 'use-case-2',
        },
      ]);
    const sendStub = sinon.stub(busStop, 'send').resolves();

    await handleUserLogin({user: {userId, companyId, email}, traceId});

    t.is(1, sendStub.getCalls().length);
    t.is('use-case-2', sendStub.getCall(0).args[0].body.choosableId);
    t.is(null, sendStub.getCall(0).args[0].body.optIn);

    t.is(1, createManyUseCaseStub.getCalls().length);
    t.is(undefined, createManyUseCaseStub.getCall(0).args[0].isOptedIn);
    t.is('use-case-2', createManyUseCaseStub.getCall(0).args[0].useCases[0].id);
    t.is(false, createManyUseCaseStub.getCall(0).args[0].useCases[0].isOptedIn);

    sinon.restore();
  },
);

test.serial(
  'user isnt assigned any default choices when they are up to date',
  async t => {
    sinon
      .stub(userModel, 'createIfNotExists')
      .callsFake(() => Promise.resolve(fakeUser));
    sinon.stub(useCaseModel, 'getAllByUserId').callsFake(() =>
      Promise.resolve([
        {
          id: 'use-case-1',
          isOptedIn: false,
          defaultSetting: true,
        },
        {
          id: 'use-case-2',
          isOptedIn: false,
          defaultSetting: false,
        },
      ]),
    );
    const createManyUseCaseStub = sinon
      .stub(choiceModel, 'createManyUseCase')
      .resolves([
        {
          id: 'choice-1',
          isOptedIn: false,
          choosableId: 'use-case-1',
        },
        {
          id: 'choice-2',
          isOptedIn: false,
          choosableId: 'use-case-2',
        },
      ]);
    const sendStub = sinon.stub(busStop, 'send').resolves();

    await handleUserLogin({user: {userId, companyId, email}, traceId});

    t.is(0, sendStub.getCalls().length);
    t.is(0, createManyUseCaseStub.getCalls().length);

    sinon.restore();
  },
);
