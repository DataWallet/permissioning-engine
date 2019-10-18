import React from 'react';
import PropTypes from 'prop-types';

export default class PureDataComponent extends React.Component {
  shouldComponentUpdate(prevProps) {
    const {data} = this.props;
    return prevProps.data && data && prevProps.data !== data;
  }

  render() {
    const {children} = this.props;
    return children;
  }
}

PureDataComponent.propTypes = {
  data: PropTypes.arrayOf(PropTypes.any).isRequired,
  children: PropTypes.node.isRequired,
};
