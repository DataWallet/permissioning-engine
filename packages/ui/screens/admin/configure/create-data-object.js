import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Box, CheckBox, Markdown} from 'grommet';
import keys from 'lodash/keys';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import TextArea from '../../../components/text-area';
import Select from '../../../components/select';
import ConfirmModal from '../../../modals/confirm';

export default function DataObjectForm({
  id,
  title,
  description,
  externalId,
  ccpaPITag,
  requiredMessage,
  onInputChange,
  onRequiredChecked,
  selectedDataSources,
  onSelectChange,
  dataSources,
  ccpaPITags,
  onSubmit,
}) {
  const [showModal, setShowModal] = useState(null);
  const [requiredMessageSelected, setRequiredMessage] = useState(false);
  const validators = [
    [title, Boolean, 'Title'],
    [externalId, Boolean, 'External ID'],
    [ccpaPITag, Boolean, 'CCPA PI Tag'],
    [selectedDataSources, xs => xs.length > 0, 'Data sources'],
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
  useEffect(() => {
    setRequiredMessage(Boolean(requiredMessage));
  }, [requiredMessage]);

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
            <Select
              isSearchable
              placeholder="CCPA PI Tag"
              name="ccpaPITag"
              onChange={onSelectChange}
              value={ccpaPITag}
              options={
                ccpaPITags &&
                ccpaPITags.map(tag => ({
                  value: tag,
                  label: tag,
                }))
              }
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
              name="selectedDataSources"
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
        <Box pad={{horizontal: 'large', vertical: 'large'}} justify="between">
          <Box direction="row" gap="small">
            <CheckBox
              checked={requiredMessageSelected}
              onChange={e => {
                setRequiredMessage(e.target.checked);
                onRequiredChecked(e.target.checked);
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
      {showModal && (
        <ConfirmModal
          confirmText="Save"
          cancelText="Cancel"
          onDismiss={() => setShowModal(null)}
          onConfirm={onSubmit}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight="500"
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
You're about to save an incomplete data object with missing fields:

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
  ccpaPITags: [],
  requiredMessage: '',
};

DataObjectForm.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  externalId: PropTypes.string,
  requiredMessage: PropTypes.string,
  ccpaPITag: PropTypes.string,
  onInputChange: PropTypes.func.isRequired,
  onRequiredChecked: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onSelectChange: PropTypes.func.isRequired,
  dataSources: PropTypes.objectOf(PropTypes.shape(dataSourcesPropTypes)),
  ccpaPITags: PropTypes.arrayOf(PropTypes.string),
  selectedDataSources: PropTypes.arrayOf(PropTypes.shape(dataSourcesPropTypes)),
};
