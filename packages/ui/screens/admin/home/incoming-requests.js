import React from 'react';
import Requests from './requests';

export default function IncomingRequests({
  deleteRequests,
  downloadRequests,
  lookupRequests,
  onFilterChange,
  selectedFilter,
  filters,
}) {
  return (
    <Requests
      deleteRequests={deleteRequests}
      downloadRequests={downloadRequests}
      lookupRequests={lookupRequests}
      onFilterChange={onFilterChange}
      filters={filters}
      selectedFilter={selectedFilter}
      sectionTitle="Incoming Requests"
      translationId="incoming-requests"
    />
  );
}

IncomingRequests.propTypes = {
  ...Requests.propTypes,
};
