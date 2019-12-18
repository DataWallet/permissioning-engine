import test from 'ava';
import sinon from 'sinon';
import handleUpdateRequest from '../../../lib/handlers/update-request';
import * as emailModule from '../../../lib/helpers/email';
import * as getPublicDataModule from '../../../lib/helpers/company-data';
import * as getPersonalizationModule from '../../../lib/helpers/company-personalization';

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  sinon.stub(emailModule, 'default').returns(Promise.resolve());
  sinon.stub(getPublicDataModule, 'default').returns(Promise.resolve({}));
  sinon.stub(getPersonalizationModule, 'default').returns(Promise.resolve({}));
  sinon
    .stub(getPersonalizationModule, 'getLogoImage')
    .returns(Promise.resolve({}));

  await handleUpdateRequest(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
