/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import DefaultDiffBox from './default-diff-box';

const DataSourceDifBox = ({diff, errors}) => {
  return <DefaultDiffBox dataType="data source" diff={diff} errors={errors} />;
};

DataSourceDifBox.defaultProps = {
  errors: {},
};

DataSourceDifBox.propTypes = {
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

export default DataSourceDifBox;
