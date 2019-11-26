import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import keys from 'lodash/keys';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import TextArea from '../../../components/text-area';
import Select from '../../../components/select';

export default function DataObjectForm({
  id,
  title,
  description,
  externalId,
  ccpaPITag,
  onInputChange,
  selectedDataSources,
  onSelectChange,
  dataSources,
  onSubmit,
}) {
  return (
    <Box width="large">
      <Box
        direction="row"
        justify="between"
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'large', top: 'large', bottom: 'medium'}}
      >
        <FormattedText
          id={`data-object-form.title-${id ? 'edit' : 'create'}`}
          defaultMessage={id ? 'Edit Data Object' : 'New Data Object'}
          size="xxlarge"
          weight={500}
        />
        <Button
          onClick={onSubmit}
          primary
          label={
            <FormattedText
              id={`category-form.submitBtn-${id ? 'edit' : 'create'}`}
              defaultMessage={id ? 'Save' : 'Create'}
              color="light-1"
            />
          }
        />
      </Box>
      <Box>
        <Box
          margin={{bottom: 'medium'}}
          border={{side: 'bottom', color: 'light-2'}}
          pad={{horizontal: 'large', vertical: 'medium'}}
        >
          <FormField
            placeholder="Title"
            value={title}
            name="title"
            onChange={onInputChange}
          />
        </Box>
        <Box
          margin={{bottom: 'medium'}}
          border={{side: 'bottom', color: 'light-2'}}
          pad={{horizontal: 'large', vertical: 'medium'}}
        >
          <FormField
            disabled={Boolean(id)}
            placeholder="External ID"
            value={externalId}
            name="externalId"
            onChange={onInputChange}
          />
        </Box>
        <Box
          margin={{bottom: 'medium'}}
          border={{side: 'bottom', color: 'light-2'}}
          pad={{horizontal: 'large', vertical: 'medium'}}
        >
          <FormField
            disabled={Boolean(id)}
            placeholder="CCPA PI Tag"
            value={ccpaPITag}
            name="ccpaPITag"
            onChange={onInputChange}
          />
        </Box>
        <Box
          pad={{horizontal: 'large', vertical: 'medium'}}
          border={{side: 'bottom', color: 'light-2'}}
        >
          <TextArea
            placeholder="Description"
            value={description}
            name="description"
            onChange={onInputChange}
          />
        </Box>
        <Box pad={{horizontal: 'large', vertical: 'medium'}}>
          <Select
            isMulti
            isSearchable
            placeholder="Choose data sources"
            name="dataSources"
            onChange={onSelectChange}
            value={selectedDataSources}
            options={
              dataSources &&
              keys(dataSources).map(key => ({
                value: dataSources[key].id,
                label: dataSources[key].title,
              }))
            }
          />
        </Box>
      </Box>
    </Box>
  );
}

const dataSourcesPropTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
};
DataObjectForm.defaultProps = {
  dataSources: {},
  selectedDataSources: [],
  id: '',
  title: '',
  description: '',
  externalId: '',
  ccpaPITag: '',
};

DataObjectForm.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  externalId: PropTypes.string,
  ccpaPITag: PropTypes.string,
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onSelectChange: PropTypes.func.isRequired,
  dataSources: PropTypes.objectOf(PropTypes.shape(dataSourcesPropTypes)),
  selectedDataSources: PropTypes.arrayOf(PropTypes.shape(dataSourcesPropTypes)),
};
