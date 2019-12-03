import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Markdown} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import FormField from '../../../components/form-field';
import TextArea from '../../../components/text-area';
import ConfirmModal from '../../../modals/confirm';

export default function DataSourceForm({
  id,
  title,
  description,
  onInputChange,
  onSubmit,
}) {
  const [showModal, setShowModal] = useState(null);
  const validators = [
    [title, Boolean, 'Title'],
    [description, Boolean, 'Description'],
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
You're about to save an incomplete data source with missing fields:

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

DataSourceForm.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};
