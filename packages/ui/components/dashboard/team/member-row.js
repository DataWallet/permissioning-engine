import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import PopoverMenu from '../../popover-menu';

export default function MemberRow({email, role, pending, menuItems}) {
  return (
    <Box
      direction="row"
      justify="between"
      border={{color: 'light-2', side: 'horizontal'}}
      pad="medium"
      gap="medium"
    >
      <Box direction="row" flex="grow" align="center">
        <Box width="80%">
          <Text size="large" weight={500}>
            {email}
          </Text>
        </Box>
        <Box>
          <Text size="large">{role}</Text>
        </Box>
      </Box>
      <Box width="27%" direction="row" justify="between" align="center">
        <Text size="large" color="primary">
          {pending && 'Pending'}
        </Text>
        <PopoverMenu items={menuItems} />
      </Box>
    </Box>
  );
}

MemberRow.defaultProps = {
  menuItems: [],
  pending: false,
};

MemberRow.propTypes = {
  email: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  pending: PropTypes.bool,
  menuItems: PopoverMenu.propTypes.items,
};
