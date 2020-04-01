import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Box, CheckBox, Markdown} from 'grommet';
import values from 'lodash/values';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import Select from '../../../components/select';
import TextArea from '../../../components/text-area';
import Toggle from '../../../components/toggle';
import RoundedBox from '../../../components/rounded-box';
import ClipboardField from '../../../components/clipboard';
import ConfirmModal from '../../../modals/confirm';

export default function UseCaseForm({
  id,
  title,
  shortDescription,
  longDescription,
  onInputChange,
  onToggleChange,
  onMessageChange,
  onSelectChange,
  optInByDefault,
  onSubmit,
  dataPointGroups,
  selectedDataPointGroups,
  warningMessage,
  requiredMessage,
}) {
  const [warningMessageSelected, setWarningMessage] = useState(false);
  const [requiredMessageSelected, setRequiredMessage] = useState(false);
  const [showModal, setShowModal] = useState(null);

  useEffect(() => {
    setWarningMessage(Boolean(warningMessage));
    setRequiredMessage(Boolean(requiredMessage));
  }, [warningMessage, requiredMessage]);

  const validators = [
    [title, Boolean, 'Title'],
    [shortDescription, Boolean, 'Short Description'],
    [longDescription, Boolean, 'Long Description'],
    [selectedDataPointGroups, xs => xs.length > 0, 'Data objects'],
    [
      requiredMessage,
      msg => {
        if (requiredMessageSelected && !msg) {
          return false;
        }
        return true;
      },
      'Required message cannot be checked without a message',
    ],
  ];

  function onClick() {
    const reasons = validators
      .map(([variable, validator, name]) => {
        if (!validator(variable)) {
          return name;
        }
        return null;
      })
      .filter(Boolean);

    if (reasons.length) {
      setShowModal(reasons);
    } else {
      onSubmit();
    }
  }

  return (
    <>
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
                id={`data-object-form.title-${id ? 'edit' : 'create'}`}
                defaultMessage={id ? 'Edit Use Case' : 'New Use Case'}
                size="xxlarge"
                weight={500}
              />
              <Button
                disabled={!title}
                onClick={onClick}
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
                  <Toggle checked={optInByDefault} onChange={onToggleChange} />
                </Box>
                <FormattedText
                  id="create-use-case.default-opt"
                  defaultMessage="Default set to {optInByDefault}"
                  values={{
                    optInByDefault: optInByDefault ? 'Opted in' : 'Opted out',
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
                  name="dataPointGroups"
                  onChange={onSelectChange}
                  value={selectedDataPointGroups}
                  options={
                    dataPointGroups &&
                    values(dataPointGroups).map(dpg => ({
                      value: dpg.id,
                      label: dpg.title,
                    }))
                  }
                />
              </Box>
            </Box>
            {id && (
              <Box
                margin={{bottom: 'medium'}}
                border={{side: 'bottom', color: 'light-2'}}
                pad={{horizontal: 'large', vertical: 'medium'}}
              >
                <FormattedText
                  id="update-use-case.public-id"
                  defaultMessage="Public ID, use this when sending remote choices"
                  color="dark-2"
                  weight={400}
                />
                <ClipboardField value={id} readOnly />
              </Box>
            )}
            <Box
              border={{side: 'bottom', color: 'light-2'}}
              pad={{horizontal: 'large', vertical: 'large'}}
              justify="between"
            >
              <Box direction="row" gap="small">
                <CheckBox
                  checked={warningMessageSelected}
                  onChange={e => {
                    setWarningMessage(e.target.checked);
                    onMessageChange({
                      name: 'warningMessage',
                      isMessageSet: e.target.checked,
                    });
                  }}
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
              pad={{horizontal: 'large', vertical: 'large'}}
              justify="between"
            >
              <Box direction="row" gap="small">
                <CheckBox
                  checked={requiredMessageSelected}
                  onChange={e => {
                    setRequiredMessage(e.target.checked);
                    onMessageChange({
                      name: 'requiredMessage',
                      isMessageSet: e.target.checked,
                    });
                  }}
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
          </Box>
        )}
      />
      {showModal && (
        <ConfirmModal
          confirmText="Save"
          cancelText="Cancel"
          onDismiss={() => setShowModal(null)}
          onConfirm={onSubmit}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight={500}
              margin={{bottom: 'xsmall'}}
              id="use-case-form-modal-header"
              defaultMessage="Missing fields"
            />
          )}
          renderBody={() => (
            <FormattedText
              color="dark-1"
              id="use-case-form-modal-body"
              defaultMessage={`
You're about to save an incomplete use case with missing fields:

${showModal.map(x => `- ${x}`).join('\n')}
`}
              as={Markdown}
            />
          )}
        />
      )}
    </>
  );
}
UseCaseForm.defaultProps = {
  title: '',
  shortDescription: '',
  longDescription: '',
  optInByDefault: true,
  dataPointGroups: null,
  id: null,
  warningMessage: '',
  requiredMessage: '',
  selectedDataPointGroups: [],
};

const dataPointGroupsPropTypes = {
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
  optInByDefault: PropTypes.bool,
  selectedDataPointGroups: PropTypes.arrayOf(
    PropTypes.shape(dataPointGroupsPropTypes),
  ),
  dataPointGroups: PropTypes.arrayOf(PropTypes.shape(dataPointGroupsPropTypes)),
  id: PropTypes.string,
  warningMessage: PropTypes.string,
  requiredMessage: PropTypes.string,
  onMessageChange: PropTypes.func.isRequired,
};
