import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {Box, Text, ThemeContext} from 'grommet';
import FormattedText from '../../../components/formatted-text';
import LineChart from '../../../components/charts/line';
import Filter from './filters';

export default function Requests({
  deleteRequests,
  downloadRequests,
  lookupRequests,
  doNotSellRequests,
  onFilterChange,
  selectedFilter,
  filters,
  sectionTitle,
  translationId,
}) {
  const {global: globalTheme} = useContext(ThemeContext);
  return (
    <Box>
      <Box
        direction="row"
        justify="between"
        align="center"
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'medium', vertical: 'small'}}
      >
        <Box>
          <FormattedText
            id={`home.${translationId}-title`}
            defaultMessage={sectionTitle}
            size="xlarge"
            weight={500}
          />
        </Box>
        <Filter
          selectedFilter={selectedFilter}
          onFilterChange={onFilterChange}
          filters={filters}
        />
      </Box>
      <Box width="100%">
        <Box direction="row">
          <Box
            width="70%"
            height="200px"
            border={{side: 'right', color: 'light-2'}}
            pad={{vertical: 'medium'}}
          >
            <Box pad={{horizontal: 'medium', bottom: 'medium'}}>
              <FormattedText
                id="home.requests-download-title"
                defaultMessage="Download"
                weight={500}
              />
              <Text weight={500} size="large" color="primary">
                {downloadRequests.length}
              </Text>
            </Box>
            <LineChart
              data={downloadRequests}
              color={globalTheme.colors.primary}
            />
          </Box>
          <Box
            width="70%"
            height="200px"
            border={{side: 'bottom', color: 'light-2'}}
            pad={{vertical: 'medium'}}
          >
            <Box pad={{horizontal: 'medium', bottom: 'medium'}}>
              <FormattedText
                id="home.requests-delete-title"
                defaultMessage="Delete"
                weight={500}
              />
              <Text weight={500} size="large" color="#ffa391">
                {deleteRequests.length}
              </Text>
            </Box>
            <LineChart data={deleteRequests} color="#ffa391" />
          </Box>
        </Box>
        <Box direction="row">
          <Box
            width="70%"
            height="200px"
            border={{side: 'top', color: 'light-2'}}
            pad={{vertical: 'medium'}}
          >
            <Box pad={{horizontal: 'medium', bottom: 'medium'}}>
              <FormattedText
                id="home.requests-lookup-title"
                defaultMessage="Categories"
                weight={500}
              />
              <Text weight={500} size="large" color="dark-2">
                {lookupRequests.length}
              </Text>
            </Box>
            <LineChart
              data={lookupRequests}
              color={globalTheme.colors['dark-2']}
            />
          </Box>
          <Box
            width="70%"
            height="200px"
            border={{side: 'left', color: 'light-2'}}
            pad={{vertical: 'medium'}}
          >
            <Box pad={{horizontal: 'medium', bottom: 'medium'}}>
              <FormattedText
                id="home.requests-donotsell-title"
                defaultMessage="Do not sell"
                weight={500}
              />
              <Text weight={500} size="large" color="dark-2">
                {doNotSellRequests.length}
              </Text>
            </Box>
            <LineChart
              data={doNotSellRequests}
              color={globalTheme.colors['dark-2']}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

const requestShape = {
  count: PropTypes.number,
  createdAt: PropTypes.string,
};

Requests.defaultProps = {
  deleteRequests: [],
  downloadRequests: [],
  lookupRequests: [],
  doNotSellRequests: [],
  sectionTitle: '',
  translationId: '',
};

Requests.propTypes = {
  deleteRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  downloadRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  lookupRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  doNotSellRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  sectionTitle: PropTypes.string,
  translationId: PropTypes.string,
  ...Filter.proptTypes,
};
