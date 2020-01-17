import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {NewUserPrivateKey} from '@datawallet/bus-stop/lib/messages/user';
import handleNewPrivateKey from '../../../../lib/services/user/handlers/new-private-key';
import * as userModel from '../../../../lib/services/user/models/user';

test('valid message', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const createIfNotExists = sinon
    .stub(userModel, 'createIfNotExists')
    .resolves();

  const body = jsf.generate(NewUserPrivateKey.schema);
  await handleNewPrivateKey({body}, {accept, reject}, {log});

  t.deepEqual(
    {
      userId: body.userId,
      privateKey: body.privateKey,
    },
    createIfNotExists.getCall(0).args[0],
  );

  t.true(accept.called);
  t.false(reject.called);
});

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleNewPrivateKey(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
