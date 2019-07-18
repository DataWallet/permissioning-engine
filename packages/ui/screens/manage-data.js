import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {FormattedMessage} from 'react-intl';
import PermissionContainer from '../components/permissioning-app/permission-container';
import PermissionCategory from '../components/permissioning-app/permission-category';
import PermissionRequest from '../components/permissioning-app/permission-request';
import DataPointGroup from '../components/permissioning-app/data-point-group';

import Content from '../components/permissioning-app/content';

export default function ManageData({categories, dataPointGroup, requests}) {
  return (
    <Content>
      <Box margin={{vertical: 'large'}}>
        <Box pad={{horizontal: 'large'}} margin={{bottom: 'xlarge'}}>
          <FormattedMessage
            id="manage-data.title"
            defaultMessage="How we use your data"
          >
            {txt => (
              <Text margin={{bottom: 'medium'}} size="2.85em" weight="bold">
                {txt}
              </Text>
            )}
          </FormattedMessage>
          <FormattedMessage
            id="manage-data.subtitle"
            defaultMessage="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
          >
            {txt => <Text size="large">{txt}</Text>}
          </FormattedMessage>
        </Box>
        <PermissionContainer
          render={() =>
            categories.map(({id, name, description}) => (
              <PermissionCategory
                key={id}
                name={name}
                description={description}
                id={id}
              />
            ))
          }
        />
      </Box>

      <Box margin={{vertical: 'large'}}>
        <Box pad={{horizontal: 'large'}} margin={{bottom: 'xlarge'}}>
          <FormattedMessage
            id="manage-data.title"
            defaultMessage="How we use your data"
          >
            {txt => (
              <Text margin={{bottom: 'medium'}} size="2.85em" weight="bold">
                {txt}
              </Text>
            )}
          </FormattedMessage>
          <FormattedMessage
            id="manage-data.subtitle"
            defaultMessage="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
          >
            {txt => <Text size="large">{txt}</Text>}
          </FormattedMessage>
        </Box>
        <PermissionContainer
          render={() => <DataPointGroup dataPointGroup={dataPointGroup} />}
        />
        {requests.map(request => {
          return (
            <PermissionContainer
              key={request.heading}
              render={() => <PermissionRequest {...request} />}
            />
          );
        })}
      </Box>
    </Content>
  );
}

ManageData.defaultProps = {
  requests: [],
};

ManageData.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.shape(PermissionCategory.propTypes))
    .isRequired,
  requests: PropTypes.arrayOf(PropTypes.shape(PermissionRequest.propTypes)),
  ...DataPointGroup.propTypes,
};
