import React from 'react';
import {Box, Button as GrommetButton, Layer} from 'grommet';
import {Close} from 'grommet-icons';
import PropTypes from 'prop-types';
import PermissionCategory from '../../components/permissioning-app/permission-category';

class SettingsModal extends React.Component {
  state = {
    expandedCategoryId: null,
  };

  expand = ({id}) => () => {
    const {expandedCategoryId} = this.state;
    if (expandedCategoryId === id) {
      this.setState({expandedCategoryId: null});
    } else {
      this.setState({expandedCategoryId: id});
    }
  };

  render() {
    const {visible, onDismiss, permissionCategories} = this.props;
    const {expandedCategoryId} = this.state;
    return (
      <Box background="white" direction="row">
        {visible && (
          <Layer onEsc={onDismiss} onClickOutside={onDismiss}>
            <Box round="small" background="white" overflow="scroll">
              <Box align="end">
                <GrommetButton
                  onClick={onDismiss}
                  icon={<Close size="small" />}
                />
              </Box>
              {permissionCategories.map((category, index) => (
                <PermissionCategory
                  key={category.categoryName}
                  expand={this.expand}
                  expanded={expandedCategoryId === index}
                  id={index}
                  {...category}
                />
              ))}
            </Box>
          </Layer>
        )}
      </Box>
    );
  }
}

SettingsModal.propTypes = {
  visible: PropTypes.bool.isRequired,
  onDismiss: PropTypes.func.isRequired,
  permissionCategories: PropTypes.arrayOf(
    PropTypes.shape(PermissionCategory.propTypes),
  ).isRequired,
};

export default SettingsModal;
