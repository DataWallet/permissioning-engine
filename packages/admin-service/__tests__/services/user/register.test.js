import test from 'ava';
import sinon from 'sinon';
import * as uploadJSONModule from '@datawallet/common/node/aws/upload-json';
import * as queryModule from '@datawallet/common/node/postgres/query';
import * as busModule from '@datawallet/bus-stop';
import * as emailModule from '../../../lib/services/email';
import * as User from '../../../lib/models/user';
import * as ActivationToken from '../../../lib/models/activation-token';
import * as Company from '../../../lib/models/company';
import * as sendEvent from '../../../lib/utils/send-event';
import UserRouter from '../../../lib/routes/user';
import {ROLE_PERMISSIONS} from '@datawallet/common/utils/admin-dashboard-roles';

const deferred = () => {
  let end;
  new Promise(resolve => {
    end = resolve;
  });

  return end;
};

const registerRoute = UserRouter.stack.find(
  ({route}) => route && route.path === '/register',
);
test.beforeEach(() => {
  sinon.restore();
  sinon.stub(queryModule, 'withTransaction').callsFake(fn => fn());
  sinon.stub(sendEvent, 'default').resolves();
});

test.serial('can register without a name', async t => {
  const newUser = {
    id: '42069',
    email: '42069@example.com',
  };
  const newCompany = {
    id: 'test-company-id',
    name: 'test-company-name',
  };
  const activationToken = {id: 'super-unguessable-confirm-token'};

  sinon.stub(uploadJSONModule, 'default').resolves();
  sinon.stub(busModule, 'send').resolves();
  sinon.stub(User, 'findUser').resolves(null);
  sinon.stub(Company, 'createCompany').resolves(newCompany);
  sinon
    .stub(ActivationToken, 'createActivationToken')
    .resolves({id: 'super-unguessable-confirm-token'});

  const createUnverifiedUser = sinon
    .stub(User, 'createUnverifiedUser')
    .resolves({
      ...newUser,
      companyId: newCompany.id,
      confirmToken: activationToken.id,
    });

  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const send = sinon.stub().callsFake(async () => {
    const unverifiedUser = await createUnverifiedUser.firstCall.returnValue;
    t.true(createUnverifiedUser.called);
    t.deepEqual(createUnverifiedUser.firstCall.args[0], {
      name: undefined,
      companyId: newCompany.id,
      email: newUser.email,
      permissions: ROLE_PERMISSIONS.owner,
      intent: undefined,
      tier: undefined,
    });
    const emailArgs = sendEmail.firstCall.args[0];
    t.is(emailArgs.userId, newUser.id);
    t.is(emailArgs.type, 'REGISTER');
    t.is(emailArgs.data.companyName, newCompany.name);
    t.regex(
      emailArgs.data.confirmUrl,
      new RegExp(`join/${unverifiedUser.confirmToken}`),
    );

    t.is(status.firstCall.args[0], 204);

    end();
  });

  const status = sinon.stub().returns({send});

  registerRoute.handle(
    {
      body: {
        email: newUser.email,
        companyName: newCompany.name,
      },
      method: 'post',
    },
    {
      status,
    },
  );

  await new Promise(resolve => setTimeout(resolve, 100));
  await end;
});

test.serial('can register with a name', async t => {
  const newUser = {
    id: '42069',
    email: '42069@example.com',
    name: 'test-name',
  };
  const newCompany = {
    id: 'test-company-id',
    name: 'test-company-name',
  };
  const activationToken = {id: 'super-unguessable-confirm-token'};

  sinon.stub(busModule, 'send').resolves();
  sinon.stub(User, 'findUser').resolves(null);
  sinon.stub(Company, 'createCompany').resolves(newCompany);
  sinon.stub(uploadJSONModule, 'default').resolves();
  sinon
    .stub(ActivationToken, 'createActivationToken')
    .resolves({id: 'super-unguessable-confirm-token'});

  const createUnverifiedUser = sinon
    .stub(User, 'createUnverifiedUser')
    .resolves({
      ...newUser,
      companyId: newCompany.id,
      confirmToken: activationToken.id,
    });

  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const send = sinon.stub().callsFake(async () => {
    const unverifiedUser = await createUnverifiedUser.firstCall.returnValue;
    t.true(createUnverifiedUser.called);
    t.deepEqual(createUnverifiedUser.firstCall.args[0], {
      name: newUser.name,
      companyId: newCompany.id,
      email: newUser.email,
      permissions: ROLE_PERMISSIONS.owner,
      intent: undefined,
      tier: undefined,
    });
    const emailArgs = sendEmail.firstCall.args[0];
    t.is(emailArgs.userId, newUser.id);
    t.is(emailArgs.type, 'REGISTER');
    t.is(emailArgs.data.companyName, newCompany.name);
    t.regex(
      emailArgs.data.confirmUrl,
      new RegExp(`join/${unverifiedUser.confirmToken}`),
    );

    t.is(status.firstCall.args[0], 204);

    end();
  });

  const status = sinon.stub().returns({send});

  registerRoute.handle(
    {
      body: {
        name: newUser.name,
        email: newUser.email,
        companyName: newCompany.name,
      },
      method: 'post',
    },
    {
      status,
    },
  );

  await new Promise(resolve => setTimeout(resolve, 100));
  await end;
});

test.serial('can register with an intent and/or a tier', async t => {
  const newUser = {
    id: '42069',
    email: '42069@example.com',
  };
  const newCompany = {
    id: 'test-company-id',
    name: 'test-company-name',
  };
  const activationToken = {id: 'super-unguessable-confirm-token'};

  sinon.stub(busModule, 'send').resolves();
  sinon.stub(User, 'findUser').resolves(null);
  sinon.stub(Company, 'createCompany').resolves(newCompany);
  sinon
    .stub(ActivationToken, 'createActivationToken')
    .resolves(activationToken);
  sinon.stub(uploadJSONModule, 'default').resolves();

  const createUnverifiedUser = sinon
    .stub(User, 'createUnverifiedUser')
    .resolves({
      ...newUser,
      companyId: newCompany.id,
      confirmToken: activationToken.id,
    });

  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const send = sinon.stub().callsFake(async () => {
    const unverifiedUser = await createUnverifiedUser.firstCall.returnValue;
    t.true(createUnverifiedUser.called);
    t.deepEqual(createUnverifiedUser.firstCall.args[0], {
      name: undefined,
      companyId: newCompany.id,
      email: newUser.email,
      permissions: ROLE_PERMISSIONS.owner,
      intent: 'fake-intent',
      tier: 'fake-tier',
    });
    const emailArgs = sendEmail.firstCall.args[0];
    t.is(emailArgs.userId, newUser.id);
    t.is(emailArgs.type, 'REGISTER');
    t.is(emailArgs.data.companyName, newCompany.name);
    t.regex(
      emailArgs.data.confirmUrl,
      new RegExp(`join/${unverifiedUser.confirmToken}`),
    );

    t.is(status.firstCall.args[0], 204);

    end();
  });

  const status = sinon.stub().returns({send});

  registerRoute.handle(
    {
      body: {
        email: newUser.email,
        companyName: newCompany.name,
        intent: 'fake-intent',
        tier: 'fake-tier',
      },
      method: 'post',
    },
    {
      status,
    },
  );

  await new Promise(resolve => setTimeout(resolve, 100));
  await end;
});
