import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import PermissionContainer from '../components/permissioning-app/permission-container';
import PermissionCategory from '../components/permissioning-app/permission-category';
import PermissionRequest from '../components/permissioning-app/permission-request';
import DataPointGroup from '../components/permissioning-app/data-point-group';

import Content from '../components/permissioning-app/content';
import FormattedText from '../components/formatted-text';

export default function ManageData({
  onDataPointChange,
  categories,
  dataPointGroup,
  requests,
}) {
  return (
    <Content>
      <Box margin={{vertical: 'large'}}>
        <PermissionContainer
          headerRender={() => (
            <Box pad={{horizontal: 'large'}}>
              <FormattedText
                id="manage-data.title"
                defaultMessage="How we use your data"
                margin={{bottom: 'medium'}}
                size="2.85em"
                weight="bold"
              />
              <FormattedText
                id="manage-data.subtitle"
                defaultMessage="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
                size="large"
              />
            </Box>
          )}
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
        <PermissionContainer
          headerRender={() => (
            <Box pad={{horizontal: 'large'}} margin={{bottom: 'medium'}}>
              <FormattedText
                id="manage-data-point.title"
                defaultMessage="Your data"
                margin={{bottom: 'medium'}}
                size="2.85em"
                weight="bold"
              />
              <FormattedText
                id="manage-data-point.subtitle"
                defaultMessage="We use your data to improve Starbucks services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
                size="large"
              />
            </Box>
          )}
          render={() => (
            <DataPointGroup
              dataPointGroup={dataPointGroup}
              onChange={onDataPointChange}
            />
          )}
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
  onDataPointChange: PropTypes.func.isRequired,
  categories: PropTypes.arrayOf(PropTypes.shape(PermissionCategory.propTypes))
    .isRequired,
  requests: PropTypes.arrayOf(PropTypes.shape(PermissionRequest.propTypes)),
  ...DataPointGroup.propTypes,
};
