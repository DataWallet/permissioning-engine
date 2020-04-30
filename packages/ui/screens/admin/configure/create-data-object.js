import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Box, CheckBox, Markdown} from 'grommet';
import keys from 'lodash/keys';
import {THIRD_PARTY_TYPES} from '@datawallet/constants/ccpa';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import TextArea from '../../../components/text-area';
import Select from '../../../components/select';
import Toggle from '../../../components/toggle';
import ConfirmModal from '../../../modals/confirm';

export default function DataObjectForm({
  id,
  title,
  description,
  externalId,
  ccpaPITag,
  requiredMessage,
  buyers,
  shares,
  onInputChange,
  onRequiredChecked,
  selectedDataSources,
  onSelectChange,
  resetSelect,
  dataSources,
  ccpaPITags,
  businessCategories,
  onSubmit,
}) {
  const [showModal, setShowModal] = useState(null);
  const [requiredMessageSelected, setRequiredMessage] = useState(false);
  const [isSold, setIsSold] = useState(false);
  const [isShared, setIsShared] = useState(false);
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

  useEffect(() => {
    setIsSold(buyers.length > 0);
    setIsShared(shares.length > 0);
  }, [buyers, shares]);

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
      <Box>
        <Box
          direction="row"
          justify="between"
          border={{side: 'bottom', color: 'light-2'}}
          pad={{horizontal: 'large', top: 'large', bottom: 'medium'}}
        >
          <Box>
            <FormattedText
              id={`data-object-form.title-${id ? 'edit' : 'create'}`}
              defaultMessage={id ? 'Edit Data Object' : 'New Data Object'}
              size="large"
              weight={500}
            />
          </Box>
          <Box direction="row" justify="end" align="center" gap="small">
            <Button
              onClick={onClick}
              outline
              label={
                <FormattedText
                  id="category-form.cancelBtn"
                  color="dark-4"
                  defaultMessage="Cancel"
                />
              }
            />
          </Box>
          <Button
            disabled={!title}
            onClick={onClick}
            primary
            label={
              <FormattedText
                id={`category-form.submitBtn-${id ? 'edit' : 'create'}`}
                defaultMessage={id ? 'Save' : 'Create'}
                color="white"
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
          <Box
            margin={{bottom: 'medium'}}
            pad={{horizontal: 'large', vertical: 'medium'}}
            gap="xsmall"
          >
            <Box direction="row" justify="between" pad={{bottom: 'medium'}}>
              <FormattedText
                size="xlarge"
                weight={500}
                margin={{bottom: 'xsmall'}}
                id="data-point-groups-form.sell"
                defaultMessage="Do you sell this data?"
              />
              <Toggle
                checked={isSold}
                onChange={checked => {
                  setIsSold(checked);
                  if (!checked) {
                    resetSelect({name: THIRD_PARTY_TYPES.BUYERS});
                  }
                }}
              />
            </Box>
            <FormattedText
              size="large"
              weight={500}
              margin={{bottom: 'xsmall'}}
              id="data-point-groups-form.category"
              defaultMessage="What business categories is it sold to?"
            />
            <Select
              isMulti
              isSearchable
              placeholder="Business categories"
              name="buyers"
              onChange={onSelectChange}
              value={buyers}
              isDisabled={!isSold}
              options={
                businessCategories &&
                businessCategories.map(
                  ({id: categoryId, title: categoryTitle}) => ({
                    value: categoryId,
                    label: categoryTitle,
                  }),
                )
              }
            />
          </Box>
          <Box
            margin={{bottom: 'medium'}}
            pad={{horizontal: 'large', vertical: 'medium'}}
            gap="xsmall"
          >
            <Box direction="row" justify="between" pad={{bottom: 'medium'}}>
              <FormattedText
                size="xlarge"
                weight={500}
                margin={{bottom: 'xsmall'}}
                id="data-point-groups-form.share"
                defaultMessage="Is this data shared with service providers ?"
              />
              <Toggle
                checked={isShared}
                onChange={checked => {
                  setIsShared(checked);
                  if (!checked) {
                    resetSelect({name: THIRD_PARTY_TYPES.SHARES});
                  }
                }}
              />
            </Box>
            <FormattedText
              size="large"
              weight={500}
              margin={{bottom: 'xsmall'}}
              id="data-point-groups-form.category"
              defaultMessage="What business categories is it shared with?"
            />
            <Select
              isMulti
              isSearchable
              placeholder="Business categories"
              name="shares"
              onChange={onSelectChange}
              isDisabled={!isShared}
              value={shares}
              options={
                businessCategories &&
                businessCategories.map(
                  ({id: categoryId, title: categoryTitle}) => ({
                    value: categoryId,
                    label: categoryTitle,
                  }),
                )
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
              placeholder="Required message"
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
  businessCategories: [],
  shares: [],
  buyers: [],
};

DataObjectForm.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  externalId: PropTypes.string,
  requiredMessage: PropTypes.string,
  ccpaPITag: PropTypes.string,
  buyers: PropTypes.arrayOf(PropTypes.string),
  shares: PropTypes.arrayOf(PropTypes.string),
  businessCategories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
    }),
  ),
  onInputChange: PropTypes.func.isRequired,
  onRequiredChecked: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onSelectChange: PropTypes.func.isRequired,
  resetSelect: PropTypes.func.isRequired,
  dataSources: PropTypes.objectOf(PropTypes.shape(dataSourcesPropTypes)),
  ccpaPITags: PropTypes.arrayOf(PropTypes.string),
  selectedDataSources: PropTypes.arrayOf(PropTypes.shape(dataSourcesPropTypes)),
};
