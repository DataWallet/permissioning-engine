import React from 'react';
import PropTypes from 'prop-types';
import Requests from './requests';
import Filter from './filters';

export default function ResolvedRequests({
  deleteRequests,
  downloadRequests,
  lookupRequests,
  saleRequests,
  onFilterChange,
  selectedFilter,
  filters,
}) {
  return (
    <Requests
      deleteRequests={deleteRequests}
      downloadRequests={downloadRequests}
      lookupRequests={lookupRequests}
      saleRequests={saleRequests}
      onFilterChange={onFilterChange}
      filters={filters}
      selectedFilter={selectedFilter}
      sectionTitle="Resolved Requests"
      translationId="resolved-requests"
    />
  );
}

const requestShape = {
  count: PropTypes.number,
  createdAt: PropTypes.string,
};
ResolvedRequests.defaultProps = {
  deleteRequests: [],
  downloadRequests: [],
  lookupRequests: [],
  saleRequests: [],
};
ResolvedRequests.propTypes = {
  deleteRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  downloadRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  lookupRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  saleRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  ...Filter.proptTypes,
};
