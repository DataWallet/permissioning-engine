import test from 'ava';
import jsf from 'json-schema-faker';
import * as R from 'ramda';
import {NewRequest} from '../../lib/messages/request';

test('valid request types', t => {
  const types = ['delete', 'download', 'lookup'];

  t.plan(types.length);

  types.forEach(type => {
    const body = {
      companyId: 'company-id',
      payload: {
        dataPointGroupIds: ['dpg-1'],
      },
      requestId: 'request-id',
      type,
      userId: 'user-id',
      origin: 'test-origin',
    };

    const report = NewRequest.validate({body});

    t.false(report.hasErrors);
  });
});

test('wrong request type', t => {
  const body = {
    companyId: 'company-id',
    payload: {
      dataPointGroupIds: ['dpg-1'],
    },
    requestId: 'request-id',
    type: 'wrong',
    userId: 'user-id',
    origin: 'test-origin',
  };

  const report = NewRequest.validate({body});

  t.true(report.hasErrors);
  t.is(report.errors.length, 1);
});

test('missing fields', t => {
  const body = {};

  const report = NewRequest.validate({body});

  t.true(report.hasErrors);
  t.is(report.errors.length, 6);
});

test('valid schema', t => {
  const examples = 10;
  t.plan(examples);

  R.forEach(() => {
    const body = jsf.generate(NewRequest.schema);
    const report = NewRequest.validate({body});
    t.false(report.hasErrors);
  }, R.range(0, examples));
});
