import React from 'react';
import PropTypes from 'prop-types';
import {Link} from 'react-router-dom';
import {Box, Button, Stack, Text} from 'grommet';
import {Notification, Configure} from 'grommet-icons';
import Squircle from '../squircle';

function Navbar({onNotificationIconClick}) {
  return (
    <Box
      tag="header"
      direction="column"
      align="center"
      justify="between"
      background="light-1"
      pad={{horizontal: 'small', top: 'large', bottom: 'medium'}}
      elevation="xsmall"
      height="100vh"
    >
      <Squircle
        background="primary"
        size="medium"
        align="center"
        justify="center"
      >
        <Text textAlign="center" size="large">
          GM
        </Text>
      </Squircle>
      <Box justify="end" gap="medium">
        <Link to="/configure">
          <Button icon={<Configure />} />
        </Link>
        <Stack anchor="top-right">
          <Button icon={<Notification />} onClick={onNotificationIconClick} />
          <Box background="primary" pad={{horizontal: 'xsmall'}} round>
            <Text>8</Text>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}

Navbar.propTypes = {
  onNotificationIconClick: PropTypes.func.isRequired,
};

export default Navbar;
