// expand([['val1', 'val2'], ['val3', 'val4'], ['val5', 'val6']]) returns "($1, $2), ($3, $4), ($5, $6)"
// eslint-disable-next-line import/prefer-default-export
export function transformTuplesToParamTokens(
  rows,
  {startAfter} = {startAfter: 0},
) {
  let index = startAfter; // starts with $1
  return rows
    .map(
      x =>
        `(${Array(x.length)
          .fill(0)
          // eslint-disable-next-line no-return-assign
          .map(() => `$${(index += 1)}`)
          .join(', ')})`,
    )
    .join(', ');
}
