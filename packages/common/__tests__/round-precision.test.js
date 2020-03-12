import test from 'ava';
import roundWithPrecision from '../shared/round-precision';

test('default rounds without a precision', t => {
  t.is(10, roundWithPrecision(10.0001));
  t.is(0, roundWithPrecision(0.4));
});

test('default rounds with', t => {
  t.is(0.4, roundWithPrecision(0.41626, 1));
  t.is(0.42, roundWithPrecision(0.41626, 2));
  t.is(0.416, roundWithPrecision(0.41626, 3));
});

test('handle edge cases (yay floating point)', t => {
  const naiveRounding = (n, precision) => {
    return Math.round(n * 10 ** precision) / 10 ** precision;
  };
  t.is(1.01, naiveRounding(1.006, 2)); // ok
  t.is(1, naiveRounding(1.005, 2)); // that's wrong!

  t.is(1.01, roundWithPrecision(1.005, 2)); // ok
});
