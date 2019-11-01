import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {ROLE_NAMES} from '@datawallet/common/utils/admin-dashboard-roles';
import DefaultPopoverMenu from '../../popover-menu';

export default function MemberRow({email, role, pending, menuItems, hideMenu}) {
  return (
    <Box
      direction="row"
      justify="between"
      border={{color: 'light-2', side: 'top'}}
      pad="medium"
    >
      <Box direction="row" flex="grow" align="center">
        <Box width="65%">
          <Text size="large" weight={500}>
            {email}
          </Text>
        </Box>
        <Box>
          <Text size="large">{ROLE_NAMES[role]}</Text>
        </Box>
      </Box>
      <Box width="30%" direction="row" justify="end" align="center" gap="large">
        <Text size="large" color="primary">
          {pending && 'Pending'}
        </Text>
        {!hideMenu && <DefaultPopoverMenu items={menuItems} />}
      </Box>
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
