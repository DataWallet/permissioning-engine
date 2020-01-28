import React from 'react';
import PropTypes from 'prop-types';
import Requests from './requests';
import Filter from './filters';

export default function ResolvedRequests(props) {
  return (
    <Requests
      sectionTitle="Resolved Requests"
      translationId="resolved-requests"
      {...props}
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
  doNotSellRequests: [],
};
ResolvedRequests.propTypes = {
  deleteRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  downloadRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  lookupRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  doNotSellRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  ...Filter.proptTypes,
};
