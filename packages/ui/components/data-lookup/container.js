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
      image:
        'https://s3.eu-central-1.amazonaws.com/test.pnyks.com/6175fdc3-4102-433e-93af-f5b4566960f2',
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
