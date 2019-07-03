import React, { useState } from 'react';
import {Accordion, AccordionPanel, Box, Button as GrommetButton, Collapsible, CheckBox, Text} from 'grommet';
import styled from 'styled-components';
import Button from '../button';
import truncate from 'lodash/truncate';
import {FormUp, FormDown} from 'grommet-icons';
import PropTypes from 'prop-types';
import Squircle from '../squircle';

const DataButton = styled(GrommetButton)`
width: 100px;
height: 30px;
`


const PermissionItem = ({
  headline,
  name,
  description,
  data=[],
  handleToggleChange,
  selected,
  icon,
}) => {
  const [open, setOpen] = useState(true);
  const [showMore, setShowMore] = useState(false);
  return (
    <Box
      background="white"
      pad={{horizontal: "small", vertical: "small"}}
      margin={{vertical: "small"}}
      border={{side: 'bottom', color: "dark-5"}}
    >
      <Box direction="row" align="center">
        <Squircle
          round="medium"
          justify="center"
          align="center"
          background="dark-5"
          margin={{left: "small"}}
        >
          {icon}
        </Squircle>
        <Box margin={{left: "small"}} flex={{grow: 3}}>
          <Text weight="bold" size="large">
            {name}
          </Text>
          <Box>
          </Box>
        </Box>
        <Box direction="row" align="center">
          <CheckBox checked={selected} toggle onChange={handleToggleChange} />
        </Box>
      </Box>
      <Box margin={{top: "small"}} align="center">
        <Button onClick={() => setOpen(!open)} icon={open ? <FormUp /> : <FormDown />} />
      </Box>
        <Collapsible open={open}>
          <Box direction="row" margin={{top: "medium"}}>
            {data.map(entry => <Box margin={{horizontal: "xsmall"}}><DataButton primary size="small" label={<Text>{entry}</Text>}/></Box>)}
          </Box>
        </Collapsible>
    </Box>
  );
};

PermissionItem.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  handleToggleChange: PropTypes.func.isRequired,
  selected: PropTypes.bool.isRequired,
  icon: PropTypes.node.isRequired,
};

export default PermissionItem;
