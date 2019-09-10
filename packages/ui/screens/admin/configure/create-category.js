import React from 'react';
import PropTypes from 'prop-types';
import {Box, Keyboard} from 'grommet';

import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import TextArea from '../../../components/text-area';

export default function CategoryForm({
  id,
  title,
  description,
  onInputChange,
  onSubmit,
  onDismiss,
}) {
  const handleSubmit = () => {
    onSubmit({id, title, description});
    onDismiss();
  };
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
          defaultMessage={id ? 'Edit Category' : 'New Category'}
          size="xxlarge"
          weight={500}
        />
      </Box>
      <Keyboard onEnter={handleSubmit}>
        <>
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
            border={{side: 'bottom', color: 'light-2'}}
            pad={{horizontal: 'large', vertical: 'medium'}}
          >
            <TextArea
              placeholder="Description"
              value={description}
              name="description"
              onChange={onInputChange}
            />
          </Box>
          <Box align="end" pad={{vertical: 'medium', horizontal: 'large'}}>
            <Box width="small">
              <Button
                onClick={handleSubmit}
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
          </Box>
        </>
      </Keyboard>
    </Box>
  );
}

CategoryForm.defaultProps = {
  id: null,
  onDismiss: null,
};

CategoryForm.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onDismiss: PropTypes.func,
};
