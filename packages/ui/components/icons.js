import React from 'react';
import styled from 'styled-components';
import {Box} from 'grommet';
import Home from '../svg/home.svg';
import Permission from '../svg/permission-on.svg';
import Settings from '../svg/settings.svg';
import Customize from '../svg/customise.svg';
import Data from '../svg/data.svg';
import Developer from '../svg/developer.svg';
import ChevronDown from '../svg/chevron-down.svg';
import Add from '../svg/add.svg';
import Delete from '../svg/delete.svg';
import Search from '../svg/search.svg';

const StyledBox = styled(Box)`
  color: ${props => props.theme.global.colors[props.color]};
  svg {
    width: ${props => props.svgWidth || '32px'};
    height: ${props => props.svgHeight || '32px'};
  }
`;

const withIcon = Component => {
  // eslint-disable-next-line react/prop-types
  return ({color, width, height, ...props}) => {
    return (
      <StyledBox color={color} svgWidth={width} svgHeight={height}>
        <Component {...props} />
      </StyledBox>
    );
  };
};

const HomeIcon = withIcon(Home);
const PermissionIcon = withIcon(Permission);
const SettingsIcon = withIcon(Settings);
const DataIcon = withIcon(Data);
const CustomizeIcon = withIcon(Customize);
const DeveloperIcon = withIcon(Developer);
const ChevronDownIcon = withIcon(ChevronDown);
const AddIcon = withIcon(Add);
const DeleteIcon = withIcon(Delete);
const SearchIcon = withIcon(Search);

export {
  HomeIcon,
  PermissionIcon,
  SettingsIcon,
  DataIcon,
  CustomizeIcon,
  DeveloperIcon,
  ChevronDownIcon,
  AddIcon,
  DeleteIcon,
  SearchIcon,
};
