import React from 'react';
import PropTypes from 'prop-types';
import {Box, Keyboard} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import TextArea from '../../../components/text-area';

export default function DataSourceForm({
  id,
  title,
  description,
  onInputChange,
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
          defaultMessage={id ? 'Edit Data Source' : 'New Data Source'}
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
      <Keyboard onEnter={onSubmit}>
        <Box>
          <Box
            margin={{bottom: 'medium'}}
            border={{side: 'bottom', color: 'light-2'}}
            pad={{horizontal: 'large', vertical: 'medium'}}
          >
            <FormField
              placeholder="Name"
              value={title}
              name="title"
              onChange={onInputChange}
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

DataSourceForm.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};
