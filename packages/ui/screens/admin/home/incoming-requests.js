import React from 'react';
import PropTypes from 'prop-types';
import Filter from './filters';
import Requests from './requests';

export default function IncomingRequests({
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
      sectionTitle="Incoming Requests"
      translationId="incoming-requests"
    />
  );
}
const requestShape = {
  count: PropTypes.number,
  createdAt: PropTypes.string,
};
IncomingRequests.defaultProps = {
  deleteRequests: [],
  downloadRequests: [],
  lookupRequests: [],
  saleRequests: [],
};

IncomingRequests.propTypes = {
  deleteRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  downloadRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  lookupRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  saleRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  ...Filter.proptTypes,
};
