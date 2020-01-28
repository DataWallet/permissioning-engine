import React from 'react';
import PropTypes from 'prop-types';
import Filter from './filters';
import Requests from './requests';

export default function IncomingRequests(props) {
  return (
    <Requests
      sectionTitle="Incoming Requests"
      translationId="incoming-requests"
      {...props}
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
  doNotSellRequests: [],
};

IncomingRequests.propTypes = {
  deleteRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  downloadRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  lookupRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  doNotSellRequests: PropTypes.arrayOf(PropTypes.shape(requestShape)),
  ...Filter.proptTypes,
};
