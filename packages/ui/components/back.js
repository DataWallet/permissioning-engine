import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import {LinkPrevious} from 'grommet-icons';
import {Link} from 'react-router-dom';

const Back = ({url}) => (
  <Link to={url}>
    <Box
      background="white"
      pad="small"
      round="50%"
      style={{position: 'fixed', left: 24, top: 24}}
    >
      <LinkPrevious color="black" />
    </Box>
  </Link>
);

Back.propTypes = {
  url: PropTypes.string.isRequired,
};

export default Back;
