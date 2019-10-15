import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import PopoverMenu from '../popover-menu';

const TableView = ({data}) => {
  const menuItems = [
    {onClick: () => {}, label: 'Restore'},
    {onClick: () => {}, label: 'View'},
  ];
  return (
    <>
      {(data || [])
        .sort((a, b) => b.current - a.current)
        .map(d => (
          <Box border={{side: 'bottom', color: 'light-2'}}>
            <Box pad={{vertical: 'large', horizontal: 'large'}}>
              <Box
                direction="row-responsive"
                justify="between"
                flex={{grow: 1}}
              >
                <Box gap="small" flex={1}>
                  <Box direction="row" gap="medium">
                    <Text weight={500} size="large">
                      Version {d.id}
                    </Text>
                    {d.current && (
                      <Text color="primary" size="large" weight={500}>
                        Deployed
                      </Text>
                    )}
                  </Box>
                  <Text color="dark-2" size="large">
                    {d.description ? d.description : 'No deployment message'}
                  </Text>
                </Box>
                <Box flex={1} direction="row" gap="xlarge">
                  <Text color="dark-2" size="large">
                    {new Date(d.createdAt).toLocaleString()}
                  </Text>
                  <Box>
                    <PopoverMenu menuItems={menuItems} />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        ))}
    </>
  );
};

TableView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      current: PropTypes.bool,
      createdAt: PropTypes.string,
      description: PropTypes.string,
    }),
  ).isRequired,
};

export default TableView;
