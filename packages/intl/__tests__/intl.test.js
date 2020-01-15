import test from 'ava';

import dotFlatten from '../lib/dot-flatten';

test('basic tests', t => {
  t.deepEqual(dotFlatten({}), {});
  t.deepEqual(dotFlatten({app: 'value'}), {app: 'value'});
  t.deepEqual(dotFlatten({'app.title': 'value'}), {
    'app.title': 'value',
  });
  t.deepEqual(
    dotFlatten({
      app: {title: 'value'},
    }),
    {'app.title': 'value'},
  );
  t.deepEqual(
    dotFlatten({
      'app.title': 'value',
      'app.not-title': 'otherValue',
    }),
    {
      'app.title': 'value',
      'app.not-title': 'otherValue',
    },
  );
  t.deepEqual(
    dotFlatten({
      app: {
        title: 'value',
        'not-title': 'otherValue',
      },
    }),
    {
      'app.title': 'value',
      'app.not-title': 'otherValue',
    },
  );
  t.deepEqual(
    dotFlatten({
      app: {
        title: 'value',
        'not-title': 'otherValue',
        'nested-key': {
          key: 'anotherValue',
        },
      },
    }),
    {
      'app.title': 'value',
      'app.not-title': 'otherValue',
      'app.nested-key.key': 'anotherValue',
    },
  );
  t.deepEqual(
    dotFlatten({
      app: {
        title: 'value',
        'not-title': 'otherValue',
        nested: {
          key: 'anotherValue',
        },
      },
      topLevelKey: {
        nested: {
          nested: {
            key: 'value',
          },
        },
      },
      'some.dot-notation.nested.key': 'yey',
    }),
    {
      'app.title': 'value',
      'app.not-title': 'otherValue',
      'app.nested.key': 'anotherValue',
      'topLevelKey.nested.nested.key': 'value',
      'some.dot-notation.nested.key': 'yey',
    },
  );
  t.deepEqual(
    dotFlatten({
      app: {
        title: 'value',
      },
      'app.title': 'realValue',
    }),
    {
      'app.title': 'realValue',
    },
  );
});
