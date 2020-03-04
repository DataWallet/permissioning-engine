import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import FormattedText from '../formatted-text';

const ContentBox = ({text}) => (
  <Box width="90%">
    <FormattedText id="on-boarding.content-title" defaultMessage={text} />
  </Box>
);

ContentBox.propTypes = {
  text: PropTypes.string.isRequired,
};

export default ContentBox;
