import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import {LinkPrevious} from 'grommet-icons';
import {Link} from 'react-router-dom';

const Back = ({url, state}) => (
  <Link
    to={{
      pathname: url,
      state,
    }}
  >
    <Box
      background="white"
      pad="12px"
      round="50%"
      width="48px"
      height="48px"
      style={{position: 'fixed', left: 32, top: 32}}
    >
      <LinkPrevious color="black" />
    </Box>
  </Link>
);

Back.propTypes = {
  url: PropTypes.string.isRequired,
  state: PropTypes.shape({
    requestType: PropTypes.string,
  }),
};

Back.defaultProps = {
  state: {},
};

export default Back;
