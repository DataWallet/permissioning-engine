import React from 'react';
import PropTypes from 'prop-types';
import {withRouter} from 'react-router';
import {Box, Text} from 'grommet';
import keys from 'lodash/keys';
import PopoverMenu from '../../../components/popover-menu';

// eslint-disable-next-line react/prop-types
const ListView = ({history: {push: redirect}, data}) => {
  const dataKeys = keys(data);
  if (dataKeys.length === 0) {
    return (
      <Box pad={{horizontal: 'large', vertical: 'large'}}>
        <Text size="large"> No deployments yet! </Text>
      </Box>
    );
  }
  return (
    <>
      {dataKeys
        .sort(
          (a, b) =>
            data[b].current - data[a].current && data[b].id - data[a].id,
        )
        .map((key, i) => {
          const dataObj = data[key];
          const menuItems = [
            {
              label: 'View',
              onClick: () => redirect(`/version-view/${dataObj.id}`),
            },
          ];
          return (
            <Box
              key={key}
              border={
                i < dataKeys.length - 1
                  ? {side: 'bottom', color: 'light-2'}
                  : null
              }
            >
              <Box pad={{vertical: 'large', horizontal: 'large'}}>
                <Box
                  direction="row-responsive"
                  justify="between"
                  flex={{grow: 1}}
                >
                  <Box gap="small" flex={1}>
                    <Box direction="row" gap="medium">
                      <Text weight={500} size="large">
                        Version {dataObj.id}
                      </Text>
                      {dataObj.current && (
                        <Text color="primary" size="large" weight={500}>
                          Deployed
                        </Text>
                      )}
                    </Box>
                    <Text color="dark-2" size="large">
                      {dataObj.description
                        ? dataObj.description
                        : 'No deployment message'}
                    </Text>
                  </Box>
                  <Box flex={1} direction="row" gap="xlarge">
                    <Text color="dark-2" size="large">
                      {new Date(dataObj.createdAt).toLocaleString()}
                    </Text>
                    <Box>
                      <PopoverMenu items={menuItems} />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })}
    </>
  );
};

ListView.defaultProps = {
  data: {},
};

ListView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      current: PropTypes.bool,
      createdAt: PropTypes.string,
      description: PropTypes.string,
    }),
  ),
};

export default withRouter(ListView);
