import React from 'react';
import PropTypes from 'prop-types';

export default class PureDataComponent extends React.Component {
  shouldComponentUpdate(prevProps) {
    const {data, errors} = this.props;
    if (!prevProps.data) {
      return Boolean(data);
    }
    return Boolean(
      (data && prevProps.data !== data) || errors !== prevProps.errors,
    );
  }

  render() {
    const {children, data} = this.props;

    let hasData = false;
    if (Array.isArray(data)) {
      hasData = data.length > 0;
    } else if (typeof data === 'object' && data) {
      hasData = Object.keys(data).length > 0;
    } else {
      hasData = Boolean(data);
    }
    if (!hasData) {
      return null;
    }
    return children;
  }
}

PureDataComponent.defaultProps = {
  errors: {},
};

PureDataComponent.propTypes = {
  data: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
  children: PropTypes.node.isRequired,
  errors: PropTypes.objectOf(PropTypes.string),
};
