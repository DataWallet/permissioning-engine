import React from 'react';
import PropTypes from 'prop-types';

import Container from '../container';

const RequestContainer = ({children, ...props}) => (
  <Container
    {...props}
    pad={{vertical: '96px'}}
    justify="center"
    align="center"
    style={{backgroundAttachment: 'fixed', position: 'relative'}}
  >
    {children}
  </Container>
);

RequestContainer.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

export default RequestContainer;
