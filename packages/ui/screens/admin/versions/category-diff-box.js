/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import DefaultDiffBox from './default-diff-box';

const EXCLUDED_KEYS = ['useCasesDisplayOrder'];

const UseCaseCategoryDiffBox = ({diff, errors}) => {
  return (
    <DefaultDiffBox
      dataType="use case category"
      diff={R.omit(EXCLUDED_KEYS, diff)}
      errors={errors}
    />
  );
};

UseCaseCategoryDiffBox.defaultProps = {
  errors: {},
};

UseCaseCategoryDiffBox.propTypes = {
  diff: PropTypes.shape({
    type: PropTypes.string,
    prevTitle: PropTypes.string,
    prevDescription: PropTypes.string,
    title: PropTypes.string,
    displayOrderIndex: PropTypes.arrayOf(PropTypes.string),
    description: PropTypes.string,
  }).isRequired,
  errors: PropTypes.objectOf(PropTypes.string),
};

export default UseCaseCategoryDiffBox;
