import test from 'ava';
import jsf from 'json-schema-faker';
import sinon from 'sinon';
import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import {STATUSES} from '@datawallet/constants/cosmos';
import handleUpdateRequest from '../../../lib/handlers/update-request';
import * as emailModule from '../../../lib/helpers/email';
import * as getPublicDataModule from '../../../lib/helpers/company-data';
import * as getPersonalizationModule from '../../../lib/helpers/company-personalization';
import * as templatesModule from '../../../lib/helpers/templates';
import * as userModel from '../../../lib/models/user';

test('no data found', async t => {
  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: t.log};

  const request = {
    id: 'id',
    companyId: 'companyId',
    createdAt: new Date(),
    updatedAt: new Date(),
    emails: [{id: 'emailId', status: 'confirmed'}],
    status: 'confirmed',
  };
  const getRequest = sinon
    .stub(userModel, 'getUser')
    .returns(Promise.resolve(request));

  let firstCall = true;
  const updateUserColumn = sinon
    .stub(userModel, 'updateUserColumn')
    .callsFake((requestId, column, value) => {
      if (firstCall) {
        firstCall = false;
        t.is(column, 'updated_at');
        t.true(value > request.updatedAt);

        return Promise.resolve({
          ...request,
          updatedAt: value,
        });
      }

      t.is(column, 'request_fulfillment_status');
      t.is(value, STATUSES.NO_DATA_FOUND);

      return Promise.resolve({
        ...request,
        requestStatus: STATUSES.NO_DATA_FOUND,
      });
    });

  const sendEmail = sinon
    .stub(emailModule, 'default')
    .returns(Promise.resolve());

  sinon.stub(getPublicDataModule, 'default').returns(Promise.resolve({}));
  sinon.stub(getPersonalizationModule, 'default').returns(Promise.resolve({}));
  sinon
    .stub(getPersonalizationModule, 'getLogoImage')
    .returns(Promise.resolve({}));

  const dataEmailBody = '+++ DATA EMAIL BODY +++';
  const dataEmail = sinon
    .stub(templatesModule, 'dataEmail')
    .returns(Promise.resolve(dataEmailBody));

  const errorEmailBody = '+++ ERROR EMAIL BODY +++';
  const errorEmail = sinon
    .stub(templatesModule, 'errorEmail')
    .returns(Promise.resolve(errorEmailBody));

  const noDataEmailBody = '+++ NO DATA EMAIL BODY +++';
  const noDataEmail = sinon
    .stub(templatesModule, 'noDataEmail')
    .returns(Promise.resolve(noDataEmailBody));

  const body = jsf.generate(CosmosUpdateRequestStatusOK.schema);
  body.status = STATUSES.NO_DATA_FOUND;

  await handleUpdateRequest({body}, {accept, reject}, {log});

  const getRequestCall = getRequest.getCall(0);
  t.is(body.requestId, getRequestCall.args[0]);

  t.false(dataEmail.called);
  t.false(errorEmail.called);
  t.true(updateUserColumn.called);
  t.false(noDataEmail.called);

  t.false(sendEmail.called);

  // TODO: re-enable when emails are sent again
  // const sendEmailCall = sendEmail.getCall(0);
  // const sendEmailArg = sendEmailCall.args[0];
  // t.is(request.emails[0].id, sendEmailArg.to);
  // t.is(noDataEmailBody, sendEmailArg.body);

  t.true(accept.called);
  t.false(reject.called);
});
