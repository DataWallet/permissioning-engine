import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import Button from '../button';
import FormattedText from '../formatted-text';

const LastStep = ({onClick}) => (
  <Box width="40px">
    <Button
      primary
      onClick={onClick}
      label={
        <FormattedText
          color="light-1"
          id="on-boarding.last-step"
          defaultMessage="Done"
        />
      }
    />
  </Box>
);

LastStep.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default LastStep;
