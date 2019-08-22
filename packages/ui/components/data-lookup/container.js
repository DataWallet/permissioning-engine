import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Close} from 'grommet-icons';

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
    style={{backgroundAttachment: 'fixed', position: 'relative'}}
  >
    <Box
      direction="row"
      alignSelf="end"
      align="center"
      style={{position: 'fixed', top: 24, right: 24}}
    >
      <Text color="white" margin={{right: 'medium'}}>
        Back to Chevrolet.com
      </Text>
      <a href="https://www.chevrolet.com">
        <Box background="white" round="50%" pad="small">
          <Close color="black" />
        </Box>
      </a>
    </Box>

    {children}

    <Button
      color="light-1"
      size="small"
      width={null}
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
