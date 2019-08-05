import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Close} from 'grommet-icons';

import Container from '../../index';
import Button from '../button';
import ChevyBG from '../../images/chevrolet-bg.png';

const RequestContainer = ({back, children, ...props}) => (
  <Container
    {...props}
    boxBackground={{image: `url(${ChevyBG})`, color: 'dark-1'}}
  >
    <Box direction="row" alignSelf="end" align="center" pad="large">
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
      style={{position: 'absolute', bottom: 36, right: 36}}
    >
      Help
    </Button>
  </Container>
);

RequestContainer.defaultProps = {
  back: null,
};

RequestContainer.propTypes = {
  back: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

export default RequestContainer;
