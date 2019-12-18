import React from 'react';
import PropTypes from 'prop-types';

import Button from '../button';
import FormattedText from '../formatted-text';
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
    <Button
      color="light-1"
      size="small"
      alignSelf="end"
      style={{position: 'fixed', bottom: 24, right: 24}}
      label={
        <a
          href="mailto:https://www.americanhomes4rent.com/contact"
          target="blank"
          style={{textDecoration: 'none'}}
        >
          <FormattedText id="container.btn.help" defaultMessage="Help" />
        </a>
      }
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
