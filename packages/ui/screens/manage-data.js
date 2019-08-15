import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import omit from 'lodash/omit';
import RoundedBox from '../components/rounded-box';
import UseCaseCategory from '../components/permissioning-app/use-case-category';
import PermissionRequest from '../components/permissioning-app/permission-request';
import DataPointGroups from '../components/permissioning-app/data-point-groups';

import Content from '../components/permissioning-app/content';
import FormattedText from '../components/formatted-text';

export default function ManageData({
  onDataPointChange,
  onDeleteSelected,
  onDownloadSelected,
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
              <UseCaseCategory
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
                defaultMessage="Select the data you'd like to download, and we'll prepare a copy for you. You can also request to have your data deleted. This process may take up to seven days."
                size="large"
              />
            </Box>
          )}
          render={() => (
            <DataPointGroups
              dataPointGroups={dataPointGroups}
              onChange={onDataPointChange}
              onDeleteSelected={onDeleteSelected}
              onDownloadSelected={onDownloadSelected}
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
    PropTypes.shape(UseCaseCategory.propTypes),
  ).isRequired,
  requests: PropTypes.arrayOf(PropTypes.shape(PermissionRequest.propTypes)),
  ...omit(DataPointGroups.propTypes, 'onChange'),
};
