import test from 'ava';
import jsf from 'json-schema-faker';
import * as R from 'ramda';
import {UpdateRequestStatus} from '../../lib/messages/request';

test('valid statuses', t => {
  const statuss = [
    'data-found',
    'deleted',
    'download-ready',
    'error',
    'no-data-found',
    'pending',
  ];

  t.plan(statuss.length);

  statuss.forEach(status => {
    const body = {
      companyId: 'company-id',
      requestId: 'request-id',
      status,
      userId: 'user-id',
    };

    const report = UpdateRequestStatus.validate({body});

    t.false(report.hasErrors);
  });
});

test('wrong status', t => {
  const body = {
    companyId: 'company-id',
    requestId: 'request-id',
    status: 'wrong',
    userId: 'user-id',
  };

  const report = UpdateRequestStatus.validate({body});

  t.true(report.hasErrors);
  t.is(report.errors.length, 1);
});

test('missing fields', t => {
  const body = {};

  const report = UpdateRequestStatus.validate({body});

  t.true(report.hasErrors);
  t.is(report.errors.length, 4);
});

test('valid schema', t => {
  const examples = 10;
  t.plan(examples);

  R.forEach(() => {
    const body = jsf.generate(UpdateRequestStatus.schema);
    const report = UpdateRequestStatus.validate({body});
    t.false(report.hasErrors);
  }, R.range(0, examples));
});
