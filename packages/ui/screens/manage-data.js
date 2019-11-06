import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import omit from 'lodash/omit';
import RoundedBox from '../components/rounded-box';
import UseCaseCategory from '../components/permissioning-app/use-case-category';
import DataPointGroups from '../components/permissioning-app/data-point-groups';

import Content from '../components/permissioning-app/content';
import FormattedText from '../components/formatted-text';

export default function ManageData({
  onDataPointChange,
  onDeleteSelected,
  onDownloadSelected,
  useCaseCategories,
  requestingDataPointGroups,
  dataPointGroups,
  companyName,
}) {
  return (
    <Content>
      <RoundedBox
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="manage-data.title"
              defaultMessage="How we use your data"
              margin={{bottom: 'small'}}
              size="xxlarge"
              weight={500}
            />
            <FormattedText
              id="manage-data.subtitle"
              defaultMessage="We use your data to improve {companyName} services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
              values={{companyName}}
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() =>
          useCaseCategories.map(({id, name, description}, i) => (
            <UseCaseCategory
              key={id}
              name={name}
              description={description}
              id={id}
              isLast={i === useCaseCategories.length - 1}
            />
          ))
        }
      />

      <RoundedBox
        headerRender={() => (
          <Box pad={{horizontal: 'large'}} margin={{bottom: 'medium'}}>
            <FormattedText
              id="manage-data-point.title"
              defaultMessage="Your data"
              margin={{bottom: 'small'}}
              size="xxlarge"
              weight={500}
            />
            <FormattedText
              id="manage-data-point.subtitle"
              defaultMessage="Select the data you'd like to download, and we'll prepare a copy for you. You can also request to have your data deleted."
              size="large"
              color="dark-2"
            />
            <FormattedText
              id="manage-data-point.disclaimer"
              defaultMessage="The process can take up to 45 days, but we usually get it done in 7."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <DataPointGroups
            dataPointGroups={dataPointGroups}
            onChange={onDataPointChange}
            onDeleteSelected={onDeleteSelected}
            onDownloadSelected={onDownloadSelected}
            fetching={requestingDataPointGroups}
          />
        )}
      />
    </Content>
  );
}

ManageData.propTypes = {
  companyName: PropTypes.string.isRequired,
  onDataPointChange: PropTypes.func.isRequired,
  useCaseCategories: PropTypes.arrayOf(
    PropTypes.shape(UseCaseCategory.propTypes),
  ).isRequired,
  ...omit(DataPointGroups.propTypes, 'onChange'),
};
