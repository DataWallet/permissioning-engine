import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, CheckBox, Keyboard} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import Select from '../../../components/select';
import TextArea from '../../../components/text-area';
import Toggle from '../../../components/toggle';
import RoundedBox from '../../../components/rounded-box';

const EDIT = 'edit';

export default function UseCaseForm({
  title,
  shortDescription,
  longDescription,
  onInputChange,
  onToggleChange,
  onSelectChange,
  defaultSetting,
  onSubmit,
  dataPointsGroup,
  selectedDataPointsGroup,
  warningMessage,
  requiredMessage,
  mode,
}) {
  const [warningMessageSelected, setWarningMessage] = useState(false);
  const [requiredMessageSelected, setRequiredMessage] = useState(false);
  return (
    <RoundedBox
      contentBoxStyle={{width: 'large', pad: {top: 'large'}}}
      render={() => (
        <Box width="large">
          <Box
            direction="row"
            justify="between"
            border={{side: 'bottom', color: 'light-2'}}
            pad={{horizontal: 'large', top: 'large', bottom: 'medium'}}
          >
            <FormattedText
              id={`data-object-form.title-${mode === EDIT ? 'edit' : 'create'}`}
              defaultMessage={mode === EDIT ? 'Edit Use Case' : 'New Use Case'}
              size="xxlarge"
              weight={500}
            />
            <Button
              onClick={onSubmit}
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
          <Keyboard
            onClick={() =>
              onSubmit({
                title,
                longDescription,
                shortDescription,
                dataPointsGroup,
                defaultSetting,
              })
            }
          >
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
                margin={{bottom: 'medium'}}
                border={{side: 'bottom', color: 'light-2'}}
                pad={{horizontal: 'large', vertical: 'medium'}}
              >
                <FormField
                  placeholder="Short Description"
                  value={shortDescription}
                  name="shortDescription"
                  onChange={onInputChange}
                />
              </Box>
              <Box
                border={{side: 'bottom', color: 'light-2'}}
                pad={{horizontal: 'large', vertical: 'medium'}}
              >
                <TextArea
                  placeholder="Long Description"
                  value={longDescription}
                  name="longDescription"
                  onChange={onInputChange}
                />
              </Box>
              <Box
                border={{side: 'bottom', color: 'light-2'}}
                pad={{horizontal: 'large', vertical: 'large'}}
                justify="between"
                direction="row"
              >
                <Box>
                  <FormattedText
                    id="create-use-case.default-opt-title"
                    defaultMessage="Default setting"
                    size="large"
                    weight={500}
                  />
                  <FormattedText
                    id="create-use-case.default-opt-subtitle"
                    defaultMessage="Define wheter data is opt-in or opt-out by default."
                    color="dark-2"
                  />
                  <FormattedText
                    id="create-use-case.default-opt-learnmore"
                    defaultMessage="Learn more"
                    color="primary"
                  />
                </Box>
                <Box>
                  <Box align="end">
                    <Toggle
                      checked={defaultSetting}
                      onChange={onToggleChange}
                    />
                  </Box>
                  <FormattedText
                    id="create-use-case.default-opt"
                    defaultMessage="Default set to {defaultSetting}"
                    values={{
                      defaultSetting: defaultSetting ? 'Opt out' : 'Opt in',
                    }}
                    color="primary"
                  />
                </Box>
              </Box>
              <Box
                border={{side: 'bottom', color: 'light-2'}}
                pad={{horizontal: 'large', vertical: 'large'}}
                justify="between"
              >
                <Box>
                  <FormattedText
                    id="create-use-case.data-objects-title"
                    defaultMessage="Data objects"
                    size="large"
                    weight={500}
                  />
                  <FormattedText
                    id="create-use-case.data-objects-subtitle"
                    defaultMessage="Add each data object that is involved for this use case."
                    color="dark-2"
                  />
                  <FormattedText
                    id="create-use-case.default-opt-learnmore"
                    defaultMessage="Manage data objects"
                    color="primary"
                  />
                </Box>
                <Box pad={{top: 'medium'}}>
                  <Select
                    isMulti
                    isSearchable
                    placeholder="Choose data objects"
                    name="dataPointsGroup"
                    onChange={onSelectChange}
                    value={selectedDataPointsGroup}
                    options={dataPointsGroup.map(d => ({
                      value: d.id,
                      label: d.title,
                    }))}
                  />
                </Box>
              </Box>
              <Box
                border={{side: 'bottom', color: 'light-2'}}
                pad={{horizontal: 'large', vertical: 'large'}}
                justify="between"
              >
                <Box direction="row" gap="small">
                  <CheckBox
                    checked={warningMessageSelected}
                    onChange={e => setWarningMessage(e.target.checked)}
                  />
                  <FormattedText
                    id="create-use-case.warning-message-title"
                    defaultMessage="Display a warning message to the use before they turn off permission"
                    color="dark-2"
                    weight={400}
                  />
                </Box>
                <Box pad={{top: 'medium'}}>
                  <FormField
                    disabled={!warningMessageSelected}
                    onChange={onInputChange}
                    value={warningMessage}
                    placeholder={
                      <FormattedText
                        id="create-use-case.warning-message-placeholder"
                        defaultMessage="Warning message"
                      />
                    }
                    name="warningMessage"
                  />
                </Box>
              </Box>
              <Box
                border={{side: 'bottom', color: 'light-2'}}
                pad={{horizontal: 'large', vertical: 'large'}}
                justify="between"
              >
                <Box direction="row" gap="small">
                  <CheckBox
                    checked={requiredMessageSelected}
                    onChange={e => setRequiredMessage(e.target.checked)}
                  />
                  <FormattedText
                    id="create-use-case.required-message-title"
                    defaultMessage="Required for service (Cannot be turned off)"
                    color="dark-2"
                    weight={400}
                  />
                </Box>
                <Box pad={{top: 'medium'}}>
                  <FormField
                    disabled={!requiredMessageSelected}
                    placeholder={
                      <FormattedText
                        id="create-use-case.required-message-placeholder"
                        defaultMessage="Required message"
                      />
                    }
                    value={requiredMessage}
                    onChange={onInputChange}
                    name="requiredMessage"
                  />
                </Box>
              </Box>
            </>
          </Keyboard>
        </Box>
      )}
    />
  );
}
UseCaseForm.defaultProps = {
  title: '',
  shortDescription: '',
  longDescription: '',
  defaultSetting: true,
  dataPointsGroup: [],
  mode: '',
  warningMessage: '',
  requiredMessage: '',
  selectedDataPointsGroup: [],
};

const dataPointsGroupPropTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
};
UseCaseForm.propTypes = {
  title: PropTypes.string,
  shortDescription: PropTypes.string,
  longDescription: PropTypes.string,
  onInputChange: PropTypes.func.isRequired,
  onToggleChange: PropTypes.func.isRequired,
  onSelectChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  defaultSetting: PropTypes.bool,
  selectedDataPointsGroup: dataPointsGroupPropTypes,
  dataPointsGroup: PropTypes.arrayOf(PropTypes.shape(dataPointsGroupPropTypes)),
  mode: PropTypes.string,
  warningMessage: PropTypes.string,
  requiredMessage: PropTypes.string,
};
