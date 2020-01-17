import test from 'ava';
import jsf from 'json-schema-faker';
import * as R from 'ramda';
import {NewUserPrivateKey} from '../../lib/messages/user';

test('valid message', t => {
  const body = {
    privateKey: 'private-key',
    userId: 'user-id',
  };

  const report = NewUserPrivateKey.validate({body});
  t.false(report.hasErrors);
});

test('missing fields', t => {
  const body = {};

  const report = NewUserPrivateKey.validate({body});

  t.true(report.hasErrors);
  t.is(report.errors.length, 2);
});

test('valid schema', t => {
  const examples = 10;
  t.plan(examples);

  R.forEach(() => {
    const body = jsf.generate(NewUserPrivateKey.schema);
    const report = NewUserPrivateKey.validate({body});
    t.false(report.hasErrors);
  }, R.range(0, examples));
});
