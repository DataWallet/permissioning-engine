import React from 'react';
import PropTypes from 'prop-types';
import {Box, Keyboard} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import TextArea from '../../../components/text-area';

const EDIT = 'EDIT';

export default function DataObjectForm({
  title,
  description,
  dataObjectId,
  onInputChange,
  onSubmit,
  mode,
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
          id={`data-object-form.title-${mode === EDIT ? 'edit' : 'create'}`}
          defaultMessage={
            mode === EDIT ? 'Edit Data Object' : 'New Data Object'
          }
          size="xxlarge"
          weight={500}
        />
        <Button
          onClick={() => onSubmit({title, description})}
          primary
          label={
            <FormattedText
              id={`category-form.submitBtn-${
                mode === EDIT ? 'edit' : 'create'
              }`}
              defaultMessage={mode === EDIT ? 'Save' : 'Create'}
              color="light-1"
            />
          }
        />
      </Box>
      <Keyboard onClick={() => onSubmit({title, description})}>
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
              placeholder="Data Object ID"
              disabled
              value={dataObjectId}
            />
          </Box>
          <Box pad={{horizontal: 'large', vertical: 'medium'}}>
            <TextArea
              placeholder="Description"
              value={description}
              name="description"
              onChange={onInputChange}
            />
          </Box>
        </Box>
      </Keyboard>
    </Box>
  );
}

DataObjectForm.defaultProps = {
  dataObjectId: '',
};
DataObjectForm.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  dataObjectId: PropTypes.string,
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  mode: PropTypes.string.isRequired,
};
