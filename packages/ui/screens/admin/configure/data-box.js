import React from 'react';
import PropTypes from 'prop-types';
import {FormNext} from 'grommet-icons';
import {Box, Text} from 'grommet';
import Button from '../../../components/button';

export default function DataBox({name, description}) {
  return (
    <Box
      pad={{horizontal: 'large', vertical: 'medium', top: 'large'}}
      border={{side: 'bottom', color: 'light-2'}}
    >
      <Box direction="row" justify="between">
        <Text margin={{bottom: 'small'}} size="large" weight={500}>
          {name}
        </Text>
        <Box height="30px" width="51px">
          <Button plain icon={<FormNext color="dark-2" />} />
        </Box>
      </Box>
      <Box width="80%">
        <Text color="dark-2" weight={400} margin={{bottom: 'small'}}>
          {description}
        </Text>
      </Box>
    </Box>
  );
}

DataBox.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};
