import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text, Keyboard} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import RoundedBox from '../../../components/rounded-box';
import TextArea from '../../../components/text-area';
import Content from '../../../components/permissioning-app/content';

export default function SectionForm({
  name,
  description,
  onInputChange,
  onSubmit,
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
              <Text weight={500} size="xxlarge">
                {name}
              </Text>
              <Button
                onClick={() => onSubmit({name, description})}
                primary
                label={
                  <FormattedText
                    id="section-form.submitBtn"
                    defaultMessage="Save"
                    color="light-1"
                  />
                }
              />
            </Box>
            <Keyboard onClick={() => onSubmit({description})}>
              <Box>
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
SectionForm.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};
