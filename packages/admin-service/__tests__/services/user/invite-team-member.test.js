import test from 'ava';
import sinon from 'sinon';
import * as queryModule from '@datawallet/common/node/postgres/query';
import * as emailModule from '../../../lib/services/email';
import * as User from '../../../lib/models/user';
import * as sendEvent from '../../../lib/utils/send-event';
import UserRouter from '../../../lib/routes/user';

const deferred = () => {
  let end;
  new Promise(resolve => {
    end = resolve;
  });

  return end;
};

const inviteRoute = UserRouter.stack.find(
  ({route}) => route && route.path === '/invite',
);
test.beforeEach(() => {
  sinon.restore();
  sinon.stub(sendEvent, 'default').resolves();
});

test('can invite a team-member', async t => {
  const adminUser = {
    id: '123',
    email: '123@example.com',
    name: 'fakey',
    permissions: ['user:create'],
    companyId: 'test-company-id',
  };
  const invitedUser = {
    id: '456',
    email: 'new@example.com',
    name: 'newbie',
    permissions: [],
    confirmToken: 'azertyuiop',
  };
  sinon.stub(queryModule, 'withTransaction').callsFake(fn => fn());
  const findUser = sinon.stub(User, 'findUser').resolves(null);
  const createUnverifiedUser = sinon
    .stub(User, 'createUnverifiedUser')
    .resolves(invitedUser);

  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const send = sinon.stub().callsFake(() => {
    t.true(createUnverifiedUser.called);
    t.true(
      createUnverifiedUser.calledWith({
        companyId: adminUser.companyId,
        permissions: invitedUser.permissions,
        email: invitedUser.email,
      }),
    );
    const emailArgs = sendEmail.firstCall.args[0];
    t.is(emailArgs.userId, invitedUser.id);
    t.is(emailArgs.type, 'INVITE');
    t.regex(
      emailArgs.data.confirmUrl,
      new RegExp(`join/${invitedUser.confirmToken}`),
    );
    t.is(emailArgs.data.name, adminUser.name);
    t.is(emailArgs.data.email, adminUser.email);

    t.is(status.firstCall.args[0], 204);

    end();
  });
  const status = sinon.stub().returns({send});

  inviteRoute.handle(
    {
      body: {
        email: invitedUser.email,
        permissions: invitedUser.permissions,
      },
      method: 'post',
      user: adminUser,
    },
    {
      status,
    },
  );

  await end;
});

test.serial('cannot invite a team-member', async t => {
  const adminUser = {
    id: '123',
    email: '123@example.com',
    name: 'fakey',
    permissions: [],
    companyId: 'test-company-id',
  };
  const invitedUser = {
    id: '456',
    email: 'new@example.com',
    name: 'newbie',
    permissions: [],
    confirmToken: 'azertyuiop',
  };
  const findUser = sinon.stub(User, 'findUser').resolves(null);
  const createUnverifiedUser = sinon
    .stub(User, 'createUnverifiedUser')
    .resolves(invitedUser);

  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const json = sinon.stub().callsFake(() => {
    t.false(findUser.called);
    t.false(createUnverifiedUser.called);
    t.false(sendEmail.called);
    t.is(status.firstCall.args[0], 403);

    end();
  });
  const status = sinon.stub().returns({json});

  inviteRoute.handle(
    {
      body: {
        email: invitedUser.email,
        permissions: invitedUser.permissions,
      },
      method: 'post',
      user: adminUser,
    },
    {
      status,
    },
    err => {
      console.log(err);
    },
  );

  await end;
});

test.serial('can resend an invitation to a team-member', async t => {
  const adminUser = {
    id: '123',
    email: '123@example.com',
    name: 'fakey',
    permissions: ['user:create'],
    companyId: 'test-company-id',
  };
  const invitedUser = {
    id: '456',
    email: 'new@example.com',
    name: 'newbie',
    permissions: [],
    confirmToken: 'azertyuiop',
    companyId: 'test-company-id',
  };
  const findUser = sinon.stub(User, 'findUser').resolves(invitedUser);
  const createUnverifiedUser = sinon
    .stub(User, 'createUnverifiedUser')
    .resolves(invitedUser);

  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const send = sinon.stub().callsFake(() => {
    t.true(findUser.called);
    t.false(createUnverifiedUser.called);

    const emailArgs = sendEmail.firstCall.args[0];
    t.is(emailArgs.userId, invitedUser.id);
    t.is(emailArgs.type, 'INVITE');
    t.regex(
      emailArgs.data.confirmUrl,
      new RegExp(`join/${invitedUser.confirmToken}`),
    );
    t.is(emailArgs.data.name, adminUser.name);
    t.is(emailArgs.data.email, adminUser.email);

    t.is(status.firstCall.args[0], 204);

    end();
  });
  const status = sinon.stub().returns({send});

  inviteRoute.handle(
    {
      body: {
        email: invitedUser.email,
        permissions: invitedUser.permissions,
      },
      method: 'post',
      user: adminUser,
    },
    {
      status,
    },
  );

  await end;
});

test.serial(
  "can't resend an invitation to a member of a different team",
  async t => {
    const adminUser = {
      id: '123',
      email: '123@example.com',
      name: 'fakey',
      permissions: ['user:create'],
      companyId: 'test-company-id',
    };
    const invitedUser = {
      id: '456',
      email: 'new@example.com',
      name: 'newbie',
      permissions: [],
      confirmToken: 'azertyuiop',
      companyId: 'different-test-company-id',
    };
    const findUser = sinon.stub(User, 'findUser').resolves(invitedUser);
    const createUnverifiedUser = sinon
      .stub(User, 'createUnverifiedUser')
      .resolves(invitedUser);

    const sendEmail = sinon.stub(emailModule, 'default').resolves();
    const end = deferred();
    const json = sinon.stub().callsFake(() => {
      t.true(findUser.called);
      t.false(createUnverifiedUser.called);
      t.false(sendEmail.called);
      t.is(status.firstCall.args[0], 401);
      end();
    });
    const status = sinon.stub().returns({json});

    inviteRoute.handle(
      {
        body: {
          email: invitedUser.email,
          permissions: invitedUser.permissions,
        },
        method: 'post',
        user: adminUser,
      },
      {
        status,
      },
    );

    await end;
  },
);
