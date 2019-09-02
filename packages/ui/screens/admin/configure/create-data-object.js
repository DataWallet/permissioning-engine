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

export default function DataObjectForm({
  name,
  description,
  dataObjectId,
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
                  mode === EDIT ? 'Edit Data Object' : 'New Data Object'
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
              <Box>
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
              </Box>
            </Keyboard>
          </Box>
        )}
      />
    </Content>
  );
}

DataObjectForm.defaultProps = {
  dataObjectId: '',
};
DataObjectForm.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  dataObjectId: PropTypes.string,
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  mode: PropTypes.string.isRequired,
};
