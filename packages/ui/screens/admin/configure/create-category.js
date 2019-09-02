import React from 'react';
import PropTypes from 'prop-types';
import {Box, Keyboard} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import TextArea from '../../../components/text-area';
import RoundedBox from '../../../components/rounded-box';
import Content from '../../../components/permissioning-app/content';

const EDIT = 'EDIT';

export default function CategoryForm({
  name,
  description,
  onInputChange,
  onSubmit,
  mode,
}) {
  return (
    <Content>
      <RoundedBox
        render={() => (
          <Box width="large">
            <Box
              direction="row"
              justify="between"
              border={{side: 'bottom', color: 'light-2'}}
              pad={{horizontal: 'large', top: 'large', bottom: 'medium'}}
            >
              <FormattedText
                id={`data-object-form.title-${
                  mode === EDIT ? 'edit' : 'create'
                }`}
                defaultMessage={
                  mode === EDIT ? 'Edit Category' : 'New Category'
                }
                size="xxlarge"
                weight={500}
              />
              <Button
                onClick={() => onSubmit({name, description})}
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
            <Keyboard onClick={() => onSubmit({name, description})}>
              <>
                <Box
                  margin={{bottom: 'medium'}}
                  border={{side: 'bottom', color: 'light-2'}}
                  pad={{horizontal: 'large', vertical: 'medium'}}
                >
                  <FormField
                    placeholder="Title"
                    value={name}
                    name="name"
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
              </>
            </Keyboard>
          </Box>
        )}
      />
    </Content>
  );
}

CategoryForm.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  mode: PropTypes.string.isRequired,
};
