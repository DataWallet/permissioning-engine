import test from 'ava';
import sinon from 'sinon';
import * as emailModule from '../../../lib/services/email';
import * as User from '../../../lib/models/user';
import AuthRouter from '../../../lib/routes/auth';
import * as sendEvent from '../../../lib/utils/send-event';

const deferred = () => {
  let end;
  new Promise(resolve => {
    end = resolve;
  });

  return end;
};

const resetRoute = AuthRouter.stack.find(({route}) => route.path === '/forgot');
test.afterEach(() => {
  sinon.restore();
  sinon.stub(sendEvent, 'default').resolves();
});

test('can request a password reset', async t => {
  const fakeUser = {
    id: '123',
    email: '123@example.com',
    name: 'fakey',
  };
  const fakePwdToken = `${Math.random()}`;

  sinon.stub(User, 'findUser').resolves(fakeUser);
  const requestPasswordResetToken = sinon
    .stub(User, 'requestPasswordResetToken')
    .resolves({resetPwdToken: fakePwdToken});
  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const end = deferred();
  const send = sinon.stub().callsFake(() => {
    t.true(requestPasswordResetToken.called);
    t.true(sendEmail.called);
    const emailArgs = sendEmail.firstCall.args[0];
    t.is(emailArgs.userId, fakeUser.id);
    t.is(emailArgs.type, 'RESET_PASSWORD');
    t.regex(emailArgs.data.resetUrl, new RegExp(`reset/${fakePwdToken}`));
    t.is(emailArgs.data.name, fakeUser.name);

    t.is(status.firstCall.args[0], 204);

    end();
  });
  const status = sinon.stub().returns({send});

  resetRoute.handle(
    {
      body: {
        email: fakeUser.email,
      },
      method: 'post',
    },
    {
      status,
    },
  );

  await end;
});

test.serial("can't request a password reset too often", async t => {
  const fakeUser = {
    id: '1234',
    email: '1234@example.com',
    name: 'fakey',
    resetPwdToken: '123',
    resetPwdExp: Date.now() + 1000,
  };
  const fakePwdToken = `${Math.random()}`;

  sinon.stub(User, 'findUser').resolves(fakeUser);
  const requestPasswordResetToken = sinon
    .stub(User, 'requestPasswordResetToken')
    .resolves({resetPwdToken: fakePwdToken});
  const end = deferred();
  const sendEmail = sinon.stub(emailModule, 'default').resolves();
  const json = sinon.stub().callsFake(() => {
    t.false(requestPasswordResetToken.called);
    t.false(sendEmail.called);
    t.is(status.firstCall.args[0], 401);
    t.true(json.called);

    end();
  });
  const status = sinon.stub().returns({json});

  resetRoute.handle(
    {
      body: {
        email: fakeUser.email,
      },
      method: 'post',
    },
    {
      status,
    },
  );

  await end;
});
