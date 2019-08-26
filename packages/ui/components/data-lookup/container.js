import React from 'react';
import PropTypes from 'prop-types';

import Container from '../../index';
import Button from '../button';
import FormattedText from '../formatted-text';
import ChevyBG from '../../images/chevrolet-bg.png';

const RequestContainer = ({children, ...props}) => (
  <Container
    {...props}
    boxBackground={{
      image: `url(${ChevyBG})`,
      color: 'blue-1',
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
