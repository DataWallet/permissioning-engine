/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import values from 'lodash';
import PureDataComponent from '../../../components/pure-data-component';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import TextArea from '../../../components/text-area';
import UseCaseDiffBox from './use-case-diff-box';
import DiffBox from './diff-box';

export default function Diff({
  description,
  diff,
  onInputChange,
  onDeployClick,
}) {
  const noChanges = values(diff).every(x => x.length === 0);
  return (
    <Box>
      <Box
        pad={{top: 'large', horizontal: 'large', bottom: 'medium'}}
        border={{side: 'horizontal', color: 'light-2'}}
      >
        <TextArea
          placeholder="Deployment Description"
          value={description}
          name="description"
          onChange={onInputChange}
          disabled={noChanges}
        />
        <Box direction="row" justify="end" pad={{vertical: 'medium'}}>
          <Button
            plain
            disabled={noChanges}
            label={
              <FormattedText
                id="versions.cancel-btn"
                defaultMessage="Cancel"
                color="dark-2"
                size="large"
              />
            }
          />
          <Box width="small">
            <Button
              primary
              disabled={noChanges}
              label={
                <FormattedText
                  id="versions.deployemnt-btn"
                  defaultMessage="Deploy"
                  color="light-1"
                />
              }
              onClick={onDeployClick}
            />
          </Box>
        </Box>
      </Box>
      <Box pad={{vertical: 'medium', horizontal: 'medium'}}>
        <FormattedText
          id="versions.changes-title"
          defaultMessage="Changes"
          weight={500}
          size="xlarge"
        />
        {noChanges && (
          <Box pad={{vertical: 'medium'}}> There are no changes.</Box>
        )}

        <PureDataComponent data={diff.useCases}>
          {diff.useCases.map(c => (
            <UseCaseDiffBox {...c} />
          ))}
        </PureDataComponent>
        <PureDataComponent data={diff.categories}>
          {diff.categories.map(c => (
            <DiffBox dataType="use case category" diff={c} />
          ))}
        </PureDataComponent>
        <PureDataComponent data={diff.dataPointGroups}>
          {diff.dataPointGroups.map(c => (
            <DiffBox dataType="data points group" diff={c} />
          ))}
        </PureDataComponent>
        <PureDataComponent data={diff.dataSources}>
          {diff.dataSources.map(c => (
            <DiffBox dataType="data sources" diff={c} />
          ))}
        </PureDataComponent>
      </Box>
    </Box>
  );
}

Diff.defaultProps = {
  description: '',
  diff: {},
};

Diff.propTypes = {
  description: PropTypes.string,
  diff: PropTypes.shape({
    useCases: PropTypes.array,
    categories: PropTypes.array,
    dataPointGroups: PropTypes.array,
    dataSources: PropTypes.array,
  }),
  onInputChange: PropTypes.func.isRequired,
  onDeployClick: PropTypes.func.isRequired,
};
