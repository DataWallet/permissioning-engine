import assert from 'assert';
import dotFlatten from '../lib/dot-flatten';

assert.deepStrictEqual(dotFlatten({}), {});
assert.deepStrictEqual(dotFlatten({app: 'value'}), {app: 'value'});
assert.deepStrictEqual(dotFlatten({'app.title': 'value'}), {
  'app.title': 'value',
});
assert.deepStrictEqual(
  dotFlatten({
    app: {title: 'value'},
  }),
  {'app.title': 'value'},
);
assert.deepStrictEqual(
  dotFlatten({
    'app.title': 'value',
    'app.not-title': 'otherValue',
  }),
  {
    'app.title': 'value',
    'app.not-title': 'otherValue',
  },
);
assert.deepStrictEqual(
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
assert.deepStrictEqual(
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
assert.deepStrictEqual(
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
assert.deepStrictEqual(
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
