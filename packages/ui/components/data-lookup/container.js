import React from 'react';
import PropTypes from 'prop-types';

import Container from '../container';
import Button from '../button';
import FormattedText from '../formatted-text';

const RequestContainer = ({children, ...props}) => (
  <Container
    {...props}
    boxBackground={{
      color: '#30387B',
      opacity: 0.8,
      image: 'https://cdn.datawallet.com/images/samba-bg.png',
    }}
    pad={{vertical: '96px'}}
    justify="center"
    align="center"
    style={{backgroundAttachment: 'fixed', position: 'relative'}}
  >
    {children}

    <Button
      color="light-1"
      size="small"
      alignSelf="end"
      style={{position: 'fixed', bottom: 24, right: 24}}
      label={<FormattedText id="container.btn.help" defaultMessage="Help" />}
    />
  </Container>
);

RequestContainer.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

export default RequestContainer;
