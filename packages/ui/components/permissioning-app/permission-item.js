import React, {useState} from 'react';
import {
  Box,
  Button as GrommetButton,
  Collapsible,
  CheckBox,
  Text,
} from 'grommet';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import Squircle from '../squircle';

const TextBox = styled(Box)`
  max-width: 70%;
`;

const PermissionItem = ({
  name,
  description,
  shortDescription,
  data,
  handleToggleChange,
  selected,
  icon,
}) => {
  const [showMore, setShowMore] = useState(false);
  return (
    <Box
      background="white"
      pad={{horizontal: 'small', vertical: 'small'}}
      border={{side: 'bottom', color: 'dark-5'}}
      overflow="scroll"
    >
      <Box direction="row" align="center" flex={{grow: 1}}>
        <Box width="4em">
          <Squircle
            round="medium"
            justify="center"
            align="center"
            background="dark-5"
            margin={{bottom: 'small'}}
          >
            {icon}
          </Squircle>
        </Box>
        <Box direction="row" justify="between" width="100vw">
          <Box pad={{left: 'small'}}>
            <Text weight="bold" size="medium">
              {name}
            </Text>
            <TextBox pad={{bottom: 'small'}}>
              <Text>{shortDescription}</Text>
              <GrommetButton
                plain
                onClick={() => setShowMore(!showMore)}
                label={
                  <Text size="xsmall">
                    {showMore ? 'Learn less' : 'Learn more'}
                  </Text>
                }
              />
            </TextBox>
          </Box>
          <CheckBox checked={selected} toggle onChange={handleToggleChange} />
        </Box>
      </Box>
      <Box flex={{grow: 1}}>
        <Collapsible open={showMore}>
          <Box
            pad={{left: '4.2em', vertical: 'small'}}
            border={{side: 'top', color: 'dark-5'}}
          >
            <Text>{description}</Text>
          </Box>
        </Collapsible>
      </Box>
      <Box pad={{left: '3.7em'}} direction="row" flex={{grow: 1}}>
        {data.map(entry => (
          <Box key={entry} margin={{horizontal: 'xsmall'}}>
            <GrommetButton
              primary
              size="small"
              label={<Text size="small">{entry}</Text>}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

PermissionItem.defaultProps = {
  description: '',
  data: [],
};

PermissionItem.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string,
  shortDescription: PropTypes.string.isRequired,
  handleToggleChange: PropTypes.func.isRequired,
  selected: PropTypes.bool.isRequired,
  data: PropTypes.arrayOf(PropTypes.string),
  icon: PropTypes.node.isRequired,
};

export default PermissionItem;
