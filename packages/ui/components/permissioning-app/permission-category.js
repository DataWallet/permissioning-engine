import React from 'react';
import {Box, Collapsible} from 'grommet';
import {FormUp, FormDown} from 'grommet-icons';
import PropTypes from 'prop-types';
import Button from '../button';
import PermissionItem from './permission-item';

const PermissionCategory = ({
  id,
  categoryName,
  categoryDescription,
  categoryShortDescription,
  categoryIcon,
  handleToggleChange,
  permissionItems,
  selected,
  expanded,
  expand = () => {},
}) => {
  return (
    <Box
      background="white"
      pad={{horizontal: 'small', vertical: 'small'}}
      flex={{grow: 1}}
    >
      <PermissionItem
        name={categoryName}
        description={categoryDescription}
        shortDescription={categoryShortDescription}
        handleToggleChange={handleToggleChange}
        selected={selected}
        icon={categoryIcon}
      />
      <Box margin={{top: 'small'}} align="center">
        <Button
          onClick={expand({id})}
          icon={expanded ? <FormUp /> : <FormDown />}
        />
      </Box>
      <Collapsible open={expanded}>
        <Box margin={{top: 'small', horizontal: 'large'}}>
          {permissionItems &&
            permissionItems.map(item => (
              <PermissionItem {...item} key={item.name} />
            ))}
        </Box>
      </Collapsible>
    </Box>
  );
};

PermissionCategory.propTypes = {
  categoryName: PropTypes.string.isRequired,
  categoryDescription: PropTypes.string.isRequired,
  categoryShortDescription: PropTypes.string.isRequired,
  categoryIcon: PropTypes.node.isRequired,
  expand: PropTypes.func.isRequired,
  expanded: PropTypes.bool.isRequired,
  handleToggleChange: PropTypes.func.isRequired,
  permissionItems: PropTypes.arrayOf(PropTypes.shape(PermissionItem.propTypes))
    .isRequired,
  selected: PropTypes.bool.isRequired,
  id: PropTypes.number.isRequired,
};

export default PermissionCategory;
