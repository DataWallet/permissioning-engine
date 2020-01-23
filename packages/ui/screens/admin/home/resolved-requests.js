import React from 'react';
import Requests from './requests';

export default function ResolvedRequests({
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
      sectionTitle="Resolved Requests"
      translationId="resolved-requests"
    />
  );
}

ResolvedRequests.propTypes = {
  ...Requests.propTypes,
};
