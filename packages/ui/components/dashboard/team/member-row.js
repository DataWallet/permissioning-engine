import React from 'react';
import PropTypes from 'prop-types';
import {Box, Grid, Text, ResponsiveContext} from 'grommet';
import {ROLE_NAMES} from '@datawallet/common/utils/admin-dashboard-roles';
import DefaultPopoverMenu from '../../popover-menu';

export default function MemberRow({email, role, pending, menuItems, hideMenu}) {
  return (
    <ResponsiveContext.Consumer>
      {size => (
        <Box
          pad={{horizontal: 'large'}}
          border={{color: 'light-2', side: 'top'}}
        >
          <Grid
            rows={['xsmall']}
            columns={['25%', 'max-content', 'auto']}
            gap={size}
          >
            <Box justify="center">
              <Text size="large" weight={500} truncate>
                {email}
              </Text>
            </Box>
            <Box justify="center">
              <Text size="large" truncate>
                {ROLE_NAMES[role]}
              </Text>
            </Box>
            <Box justify="end" direction="row" align="center" gap={size}>
              <Box justify="center">
                <Text size="large" color="primary" truncate>
                  {pending && 'Pending'}
                </Text>
              </Box>
              <Box flex={{shrink: 0}}>
                {!hideMenu && <DefaultPopoverMenu items={menuItems} />}
              </Box>
            </Box>
          </Grid>
        </Box>
      )}
    </ResponsiveContext.Consumer>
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
