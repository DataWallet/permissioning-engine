import test from 'ava';
import sinon from 'sinon';
import * as verify from '../../lib/services/verify';
import * as phoneModule from '../../lib/helpers/phone';
import * as userModel from '../../lib/models/user';
import * as getPublicDataModule from '../../lib/helpers/company-data';

test('data found', async t => {
  const phone = {id: '+1 (555) 555-1234', status: 'pending', code: 'test'};
  const request = {
    id: 'id',
    companyId: 'companyId',
    createdAt: new Date(),
    updatedAt: new Date(),
    status: 'pending',
    phones: [phone],
    emails: [],
  };
  sinon.stub(userModel, 'getUser').callsFake(() => Promise.resolve(request));

  const updateUserColumn = sinon
    .stub(userModel, 'updateUserColumn')
    .callsFake((requestId, column, data) => {
      t.is(requestId, 'id');
      t.is(column, 'phones');

      t.is(data.length, 1);
      t.truthy(data[0].lastSent);

      return Promise.resolve();
    });

  sinon.stub(getPublicDataModule, 'default').returns(Promise.resolve({}));

  const sendPhone = sinon
    .stub(phoneModule, 'default')
    .returns(Promise.resolve());

  const resSendMock = sinon
    .mock()
    .exactly(2)
    .withArgs();
  const resStatusMock = sinon
    .mock()
    .exactly(2)
    .withArgs(200)
    .returns({
      send: resSendMock,
    });
  await verify.default(
    {body: {id: 'id', phone: phone.id}},
    {status: resStatusMock},
  );
  await verify.default(
    {body: {id: 'id', phone: phone.id}},
    {status: resStatusMock},
  );

  t.is(1, updateUserColumn.getCalls().length);
  t.is(1, sendPhone.getCalls().length);
  t.is(2, resSendMock.getCalls().length);
  t.is(2, resStatusMock.getCalls().length);
});
