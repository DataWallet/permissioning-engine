import React from 'react';
import {Box, CheckBox, Collapsible} from 'grommet';
import {FormUp, FormDown} from 'grommet-icons';
import PropTypes from 'prop-types';
import Button from '../button';
import PermissionItem from './permission-item';
import Squircle from '../squircle';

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

export const PlaceholderPermissionCategory = () => {
  return (
    <Box
      background="white"
      round="small"
      height="xsmall"
      align="center"
      pad={{horizontal: 'medium'}}
      direction="row"
      width="large"
      margin={{vertical: 'small'}}
    >
      <Box direction="row" align="center" flex={{grow: 1}}>
        <Box width="4em">
          <Squircle
            round="medium"
            justify="center"
            align="center"
            background="dark-5"
            margin={{bottom: 'small'}}
          />
        </Box>
        <Box
          direction="row"
          justify="between"
          width="100vw"
          pad={{bottom: 'medium'}}
        >
          <Box pad={{left: 'small'}}>
            <Box
              width="30em"
              height="1em"
              background="dark-5"
              margin={{vertical: 'small'}}
            />
            <Box width="10em" height="1em" background="dark-5" />
          </Box>
          <CheckBox disabled toggle />
        </Box>
      </Box>
    </Box>
  );
};

export default PermissionCategory;
