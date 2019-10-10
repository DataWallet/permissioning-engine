/* eslint-disable no-return-assign */
import flatten from 'lodash/flatten';

// expand([['val1', 'val2'], ['val3', 'val4'], ['val5', 'val6']]) returns "($1, $2), ($3, $4), ($5, $6)"
function expand(rows) {
  let index = 0; // starts with $1
  return rows
    .map(
      x =>
        `(${Array(x.length)
          .fill(0)
          .map(() => `$${(index += 1)}`)
          .join(', ')})`,
    )
    .join(', ');
}

export {expand, flatten};
