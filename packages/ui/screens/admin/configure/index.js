/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import ConfigurationBox from './config-box';

export default function Configure({
  configBoxId,
  onDataEditClick,
  onDataDeleteClick,
  onDataDragEnd,
  dataKey,
  dataDisplayOrder,
  data,
  fetching,
  dataComponent,
  sectionTitle,
  sectionDescription,
  translationId,
  modalContent,
  tipText,
  addBtnConfig,
  onSectionEditClick,
  locked,
}) {
  return (
    <RoundedBox
      contentBoxStyle={{width: 'xlarge', pad: {top: 'large'}}}
      render={() => (
        <ConfigurationBox
          id={configBoxId}
          data={data}
          locked={locked}
          fetching={fetching}
          onDataEditClick={onDataEditClick}
          onDataDeleteClick={onDataDeleteClick}
          onDataDragEnd={onDataDragEnd}
          dataKey={dataKey}
          dataComponent={dataComponent}
          dataDisplayOrder={dataDisplayOrder}
          onSectionEditClick={onSectionEditClick}
          modalContent={modalContent}
          addBtnConfig={{
            label: (
              <FormattedText
                id={`admin-configure-{translationId}.addBtn`}
                defaultMessage={addBtnConfig.title}
                color="light-1"
                weight={500}
                size="large"
              />
            ),
            ...addBtnConfig,
          }}
          tipText={
            <FormattedText
              id={`admin-configure-${translationId}.tip-text`}
              defaultMessage={tipText}
              color="dark-2"
              weight={400}
            />
          }
          title={
            <FormattedText
              id={`admin-configure-${translationId}.title`}
              defaultMessage={sectionTitle}
              weight={500}
              size="xxlarge"
              margin={{bottom: 'small'}}
            />
          }
          description={sectionDescription}
        />
      )}
    />
  );
}
Configure.defaultProps = {
  modalContent: null,
  data: null,
  addBtnConfig: null,
  sectionDescription: null,
  locked: false,
};

Configure.propTypes = {
  onDataEditClick: PropTypes.func.isRequired,
  configBoxId: PropTypes.number.isRequired,
  onDataDragEnd: PropTypes.func.isRequired,
  dataKey: PropTypes.string.isRequired,
  dataDisplayOrder: PropTypes.arrayOf(PropTypes.string).isRequired,
  dataComponent: PropTypes.func.isRequired,
  onDataDeleteClick: PropTypes.func.isRequired,
  onSectionEditClick: PropTypes.func.isRequired,
  data: PropTypes.object,
  fetching: PropTypes.bool.isRequired,
  sectionTitle: PropTypes.string.isRequired,
  sectionDescription: PropTypes.string,
  translationId: PropTypes.string.isRequired,
  modalContent: PropTypes.node,
  addBtnConfig: PropTypes.shape({
    title: PropTypes.string.isRequired,
  }),
  tipText: PropTypes.string.isRequired,
  locked: PropTypes.bool,
};
