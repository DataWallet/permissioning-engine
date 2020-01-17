import React, {useState} from 'react';
import {func, bool, number} from 'prop-types';
import {Box} from 'grommet';
import FormattedText from '../../formatted-text';
import DueIn from './filters/due-in';
import Types from './filters/types';
import Statuses from './filters/statuses';
import UpdatedRange from './filters/updated-range';
import Button from '../../button';

function ActivityFilters({
  dueIn,
  types,
  statuses,
  startDate,
  endDate,
  onChange,
  resultLength,
  resultsPerPage,
  pristine,
}) {
  const [openedMenu, setOpenedMenu] = useState(null);

  return (
    <Box
      border={{
        side: 'top',
        color: 'light-3',
      }}
      pad={{vertical: 'medium'}}
      direction="column"
      flex={{shrink: 0}}
    >
      <Box gap="medium">
        <Box direction="row" justify="between">
          <Box direction="row" align="end" gap="small">
            <FormattedText
              id="activity.filters.title"
              defaultMessage="Filter requests"
              weight={500}
            />
            {!pristine && (
              <FormattedText
                id="activity.filters.n-results"
                defaultMessage="{n} results"
                values={{n: resultLength}}
                color="dark-2"
              />
            )}
          </Box>
          <Box>
            <FormattedText
              id="activity.filters.n-results-per-page"
              defaultMessage="{n} results / page"
              values={{n: resultsPerPage}}
              color="dark-2"
            />
          </Box>
        </Box>
        <Box direction="row" justify="between" align="center">
          <Box direction="row" gap="small">
            <DueIn
              dueIn={dueIn}
              menuOpened={openedMenu === 'dueIn'}
              onMenuOpen={opened => setOpenedMenu(opened ? 'dueIn' : null)}
              onItemClick={key => onChange('dueIn', key)}
            />
            <Types
              types={types}
              menuOpened={openedMenu === 'types'}
              onMenuOpen={opened => setOpenedMenu(opened ? 'types' : null)}
              onItemClick={key => onChange('types', key)}
            />
            <Statuses
              statuses={statuses}
              menuOpened={openedMenu === 'status'}
              onMenuOpen={opened => setOpenedMenu(opened ? 'status' : null)}
              onItemClick={key => onChange('statuses', key)}
            />
            <UpdatedRange
              startDate={startDate}
              endDate={endDate}
              menuOpened={openedMenu === 'updatedAt'}
              onMenuOpen={opened => setOpenedMenu(opened ? 'updatedAt' : null)}
              onRangeChange={newDates => onChange('updatedAt', newDates)}
            />
          </Box>
          <Box>
            <Button
              disabled={pristine}
              label="Reset filters"
              onClick={() => onChange('reset')}
              height="2.5rem"
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

ActivityFilters.defaultProps = {
  dueIn: DueIn.defaultProps.dueIn,
  types: Types.defaultProps.types,
  statuses: Statuses.defaultProps.statuses,
  startDate: UpdatedRange.defaultProps.startDate,
  endDate: UpdatedRange.defaultProps.endDate,
  resultLength: 0,
  pristine: true,
};

ActivityFilters.propTypes = {
  dueIn: DueIn.propTypes.dueIn,
  types: Types.propTypes.types,
  statuses: Statuses.propTypes.statuses,
  startDate: UpdatedRange.propTypes.startDate,
  endDate: UpdatedRange.propTypes.endDate,
  onChange: func.isRequired,
  resultLength: number,
  resultsPerPage: number.isRequired,
  pristine: bool,
};

export default ActivityFilters;
