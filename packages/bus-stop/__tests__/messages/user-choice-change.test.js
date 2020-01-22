import test from 'ava';
import jsf from 'json-schema-faker';
import * as R from 'ramda';
import {UserChoiceChange} from '../../lib/messages/user-choice-change';

test('valid message', t => {
  const body = {
    companyId: 'company-id',
    optIn: true,
    choosableId: 'use-case-id',
    choosableType: 'use-case',
    userId: 'user-id',
    choiceId: 'choice-id',
  };

  const report = UserChoiceChange.validate({body});

  t.false(report.hasErrors);
});

test('missing fields', t => {
  const body = {};

  const report = UserChoiceChange.validate({body});

  t.true(report.hasErrors);
  t.is(report.errors.length, 5);
});

test('valid schema', t => {
  const examples = 10;
  t.plan(examples);

  R.forEach(() => {
    const body = jsf.generate(UserChoiceChange.schema);
    const report = UserChoiceChange.validate({body});
    t.false(report.hasErrors);
  }, R.range(0, examples));
});
