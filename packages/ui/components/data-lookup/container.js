import React from 'react';
import PropTypes from 'prop-types';

import FormattedText from '../formatted-text';
import Container from '../container';
import Button from '../button';

const RequestContainer = ({children, helpUrl, ...props}) => (
  <Container
    {...props}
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
      href={helpUrl}
      target="blank"
      label={<FormattedText id="container.btn.help" defaultMessage="Help" />}
    />
  </Container>
);

RequestContainer.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  helpUrl: PropTypes.string.isRequired,
};

export default RequestContainer;
