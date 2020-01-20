import React from 'react';
import {number, func} from 'prop-types';
import {Box, Text} from 'grommet';
import Button from '../../button';

const ELLIPSIS = '…';
export default function ActivityTableControls({page, maxPages, onSelect}) {
  const pages = Array(maxPages)
    .fill(0)
    .map((_, i) => i + 1)
    .filter(
      (_, i) =>
        i === 0 || i === maxPages - 1 || (i >= page - 2 && i <= page + 2),
    );

  if (pages.length > 1) {
    if (pages[1] !== 2) {
      pages.splice(1, 0, ELLIPSIS);
    }
    if (pages[pages.length - 2] !== maxPages - 1) {
      pages.splice(pages.length - 1, 0, ELLIPSIS);
    }
  }

  if (pages.length === 0) {
    pages.push(ELLIPSIS);
  }

  return (
    <Box
      direction="row"
      background="light-1"
      round="18px"
      flex={{shrink: 0}}
      pad={{horizontal: 'medium'}}
      style={{
        boxShadow: '0 4px 8px 0 rgba(0,0,0,0.28)',
      }}
    >
      {pages.map((n, i) => {
        const isCurrent = page === n - 1;
        const isEllipsis = n === ELLIPSIS;

        return (
          <Button
            // eslint-disable-next-line react/no-array-index-key
            key={i}
            plain
            onClick={
              maxPages === 0 || isCurrent || isEllipsis
                ? null
                : () => onSelect(n - 1)
            }
            label={
              <Text color={isCurrent && maxPages > 0 ? 'primary' : 'dark-2'}>
                {n}
              </Text>
            }
          />
        );
      })}
    </Box>
  );
}

ActivityTableControls.defaultProps = {
  page: 0,
  maxPages: 0,
};

ActivityTableControls.propTypes = {
  page: number,
  maxPages: number,
  onSelect: func.isRequired,
};
