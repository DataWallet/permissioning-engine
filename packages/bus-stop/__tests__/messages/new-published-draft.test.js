import test from 'ava';
import jsf from 'json-schema-faker';
import * as R from 'ramda';
import testDraft from '@datawallet/common/node/tests/fixtures/draft';
import {NewPublishedDraft} from '../../lib/messages/draft';

test('valid draft', t => {
  const body = testDraft;
  const report = NewPublishedDraft.validate({body});

  if (report.hasErrors) {
    t.log(JSON.stringify(report, null, 2));
  }

  t.false(report.hasErrors);
});

test('missing fields', t => {
  const body = {};

  const report = NewPublishedDraft.validate({body});

  t.true(report.hasErrors);
  const mandatoryFields = [
    'categories',
    'useCases',
    'dataSources',
    'dataPointGroups',
    'dataDisplayOrder',
    'personalization',
    'settings',
    'draftId',
  ];
  t.is(report.errors.length, mandatoryFields.length);
});

test('valid schema', t => {
  const examples = 10;
  t.plan(examples);

  R.forEach(() => {
    const body = jsf.generate(NewPublishedDraft.schema);
    const report = NewPublishedDraft.validate({body});

    if (report.hasErrors) {
      t.log(JSON.stringify(body, null, 2));
      t.log(JSON.stringify(report, null, 2));
    }

    t.false(report.hasErrors);
  }, R.range(0, examples));
});
