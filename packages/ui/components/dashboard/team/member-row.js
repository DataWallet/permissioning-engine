import React from 'react';
import PropTypes from 'prop-types';
import {Box, Grid, Text} from 'grommet';
import {ROLE_NAMES} from '@datawallet/common/utils/admin-dashboard-roles';
import DefaultPopoverMenu from '../../popover-menu';

export default function MemberRow({email, role, pending, menuItems, hideMenu}) {
  return (
    <Box pad={{horizontal: 'large'}} border={{color: 'light-2', side: 'top'}}>
      <Grid
        rows={['xsmall']}
        columns={['25%', '38%', '10%', '10%']}
        gap="large"
      >
        <Box justify="center">
          <Text size="large" weight={500} truncate>
            {email}
          </Text>
        </Box>
        <Box pad={{left: 'xlarge'}} justify="center">
          <Text size="large">{ROLE_NAMES[role]}</Text>
        </Box>
        <Box justify="center">
          <Text size="large" color="primary">
            {pending && 'Pending'}
          </Text>
        </Box>
        <Box justify="center">
          {!hideMenu && <DefaultPopoverMenu items={menuItems} />}
        </Box>
      </Grid>
    </Box>
  );
}

MemberRow.defaultProps = {
  menuItems: [],
  pending: false,
  hideMenu: false,
};

MemberRow.propTypes = {
  email: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  pending: PropTypes.bool,
  menuItems: DefaultPopoverMenu.propTypes.items,
  hideMenu: PropTypes.bool,
};
