import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import omit from 'lodash/omit';
import RoundedBox from '../components/rounded-box';
import PermissionCategory from '../components/permissioning-app/permission-category';
import PermissionRequest from '../components/permissioning-app/permission-request';
import DataPointGroups from '../components/permissioning-app/data-point-groups';

import Content from '../components/permissioning-app/content';
import FormattedText from '../components/formatted-text';

export default function ManageData({
  onDataPointChange,
  useCaseCategories,
  dataPointGroups,
  requests,
}) {
  return (
    <Content>
      <Box margin={{vertical: 'large'}}>
        <RoundedBox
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
            useCaseCategories.map(({id, name, description}) => (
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
        <RoundedBox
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
            <DataPointGroups
              dataPointGroups={dataPointGroups}
              onChange={onDataPointChange}
            />
          )}
        />
        {requests.map(request => {
          return (
            <RoundedBox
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
  useCaseCategories: PropTypes.arrayOf(
    PropTypes.shape(PermissionCategory.propTypes),
  ).isRequired,
  requests: PropTypes.arrayOf(PropTypes.shape(PermissionRequest.propTypes)),
  ...omit(DataPointGroups.propTypes, 'onChange'),
};
