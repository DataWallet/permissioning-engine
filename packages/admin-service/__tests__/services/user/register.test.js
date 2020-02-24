import test from 'ava';
import sinon from 'sinon';
import * as busModule from '@datawallet/bus-stop';
import * as emailModule from '../../../lib/services/email';
import * as User from '../../../lib/models/user';
import * as Company from '../../../lib/models/company';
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
});

test('can register without a name', async t => {
  const newUser = {
    id: '42069',
    email: '42069@example.com',
    confirmToken: 'super-unguessable-confirm-token',
  };
  const newCompany = {
    id: 'test-company-id',
    name: 'test-company-name',
  };

  sinon.stub(busModule, 'send').resolves();
  sinon.stub(User, 'findUser').resolves(null);
  sinon.stub(Company, 'createCompany').resolves(newCompany);

  const createUnverifiedUser = sinon
    .stub(User, 'createUnverifiedUser')
    .resolves({
      ...newUser,
      companyId: newCompany.id,
    });

  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const send = sinon.stub().callsFake(() => {
    t.true(createUnverifiedUser.called);
    t.true(
      createUnverifiedUser.calledWith({
        name: undefined,
        companyId: newCompany.id,
        email: newUser.email,
        permissions: ROLE_PERMISSIONS.owner,
      }),
    );
    const emailArgs = sendEmail.firstCall.args[0];
    t.is(emailArgs.userId, newUser.id);
    t.is(emailArgs.type, 'REGISTER');
    t.is(emailArgs.data.companyName, newCompany.name);
    t.regex(
      emailArgs.data.confirmUrl,
      new RegExp(`join/${newUser.confirmToken}`),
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
    confirmToken: 'super-unguessable-confirm-token',
  };
  const newCompany = {
    id: 'test-company-id',
    name: 'test-company-name',
  };

  sinon.stub(busModule, 'send').resolves();
  sinon.stub(User, 'findUser').resolves(null);
  sinon.stub(Company, 'createCompany').resolves(newCompany);

  const createUnverifiedUser = sinon
    .stub(User, 'createUnverifiedUser')
    .resolves({
      ...newUser,
      companyId: newCompany.id,
    });

  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const send = sinon.stub().callsFake(() => {
    t.true(createUnverifiedUser.called);
    t.true(
      createUnverifiedUser.calledWith({
        name: newUser.name,
        companyId: newCompany.id,
        email: newUser.email,
        permissions: ROLE_PERMISSIONS.owner,
      }),
    );
    const emailArgs = sendEmail.firstCall.args[0];
    t.is(emailArgs.userId, newUser.id);
    t.is(emailArgs.type, 'REGISTER');
    t.is(emailArgs.data.companyName, newCompany.name);
    t.regex(
      emailArgs.data.confirmUrl,
      new RegExp(`join/${newUser.confirmToken}`),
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
