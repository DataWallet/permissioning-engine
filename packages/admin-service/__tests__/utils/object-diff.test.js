import objectDiff from '../../lib/utils/object-diff';
import test from 'ava';

const left = {
  one: 1,
  two: [1, 2],
  three: {more: 'items', over: 'here'},
  four: 'four',
  five: 5,
};

const right = {
  one: 1,
  two: [1, 3],
  three: {more: 'robots', over: 'here'},
  four: 4,
  six: 6,
};

const diff = objectDiff(left, right);

test('object-diff: only detects changed', t => {
  t.deepEqual(Object.keys(diff), ['two', 'three', 'four', 'five', 'six']);
});

test('object-diff: diffs arrays by returning the full array of items', t => {
  t.deepEqual(diff.two, [
    [1, 2],
    [1, 3],
  ]);
});

test('object-diff: diffs objects by returning only changed items', t => {
  t.deepEqual(diff.three, {more: ['items', 'robots']});
});

test('object-diff: detects plain value differences', t => {
  t.deepEqual(diff.four, ['four', 4]);
});

test('object-diff: detects removed values', t => {
  t.deepEqual(diff.five, [5, undefined]);
});

test('object-diff: detects added values', t => {
  t.deepEqual(diff.six, [undefined, 6]);
});
