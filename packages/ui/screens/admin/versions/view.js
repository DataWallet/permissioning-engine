/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import UseCaseDiffBox from './use-case-diff-box';
import DefaultDiffBox from './default-diff-box';
import DataPointsGroupDiffBox from './data-points-group-diff-box';
import DataSourceDiffBox from './data-source-diff-box';
import PersonalizationDiffBox from './personalization-diff-box';
import CompanySettingsDiffBox from './company-settings-diff-box';

const Header = ({current, createdAt}) => {
  return (
    <Box
      pad={{vertical: 'large', horizontal: 'large'}}
      direction="row"
      justify="between"
      border={{side: 'bottom', color: 'light-2'}}
    >
      <Box gap="small">
        <FormattedText
          id="versions.header-title"
          defaultMessage="Version History"
          weight={500}
          size="xxlarge"
        />
        {current && (
          <FormattedText
            id="versions.header-title"
            defaultMessage="Deployed"
            weight={500}
            size="large"
            color="primary"
          />
        )}
      </Box>
      <Box justify="end">
        <Text color="dark-2" size="large">
          {new Date(createdAt).toLocaleString()}
        </Text>
      </Box>
    </Box>
  );
};

Header.defaultProps = {
  current: false,
};

Header.propTypes = {
  current: PropTypes.bool,
  createdAt: PropTypes.string.isRequired,
};

const Content = ({
  description,
  categories,
  useCases,
  dataPointGroups,
  dataSources,
  personalization,
  settings,
}) => {
  return (
    <Box>
      <Box
        pad={{vertical: 'large', horizontal: 'large'}}
        border={{side: 'bottom', color: 'light-2'}}
      >
        <Text size="large">
          {description}
          {!description && 'No deployment message'}
        </Text>
      </Box>
      <Box pad={{vertical: 'large', horizontal: 'large'}}>
        <FormattedText
          id="versions.changes-title"
          defaultMessage="Changes"
          weight={500}
          size="xlarge"
        />
        {categories.map(c => (
          <DefaultDiffBox dataType="use case category" diff={c} />
        ))}
        {useCases.map(c => (
          <UseCaseDiffBox {...c} />
        ))}
        {dataPointGroups.map(dpg => (
          <DataPointsGroupDiffBox diff={dpg} dataSources={dataSources} />
        ))}
        {dataSources.map(ds => (
          <DataSourceDiffBox diff={ds} />
        ))}
        {Object.keys(personalization).length > 0 && (
          <PersonalizationDiffBox diff={personalization} />
        )}
        {Object.keys(settings).length > 0 && (
          <CompanySettingsDiffBox diff={settings} />
        )}
      </Box>
    </Box>
  );
};

Content.defaultProps = {
  categories: [],
  useCases: [],
  dataPointGroups: [],
  dataSources: [],
  personalization: {},
  settings: {},
  description: '',
};

Content.propTypes = {
  useCases: PropTypes.arrayOf(PropTypes.object),
  categories: PropTypes.arrayOf(PropTypes.object),
  dataPointGroups: PropTypes.arrayOf(PropTypes.object),
  dataSources: PropTypes.arrayOf(PropTypes.object),
  personalization: PropTypes.object,
  settings: PropTypes.object,
  description: PropTypes.string,
};

export default function View({version}) {
  const diff = version.draftDiff ? version.draftDiff : {};

  return (
    <RoundedBox
      contentBoxStyle={{width: 'xlarge'}}
      headerPadding={{}}
      headerRender={() => (
        <Header current={version.current} createdAt={version.createdAt} />
      )}
      render={() => <Content description={version.description} {...diff} />}
    />
  );
}

View.defaultProps = {
  version: {},
};

View.propTypes = {
  version: PropTypes.shape({
    id: PropTypes.number,
    current: PropTypes.bool,
    createdAt: PropTypes.string,
    description: PropTypes.string,
    draftJson: PropTypes.object,
    draftDiff: PropTypes.object,
  }),
};
